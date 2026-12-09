"""
Compilador e Saneador de Listas IPTV (.m3u / .m3u8) -> D1 Seed + Lista Limpa.
- Varre listas locais do projeto (ignorando vip_privado/).
- Bloqueia automaticamente URLs com chaves expostas (?key=AIza) e honeypots conhecidos.
- Remove duplicados, preserva URL reserva (backup_url) e gera uid determinístico.
- Gera:
  1) ECOSSISTEMA_STREAMING_IPTV/saida/lista_limpa_funcional.m3u8
  2) cloudflare-worker-proxy/seed_channels.sql
"""

import argparse
import concurrent.futures
import hashlib
import pathlib
import re
import time
import urllib.error
import urllib.request

BASE_DIR = pathlib.Path(__file__).resolve().parent
REPO_ROOT = BASE_DIR.parent
SAIDA_DIR = BASE_DIR / "saida"
DOCS_DIR = REPO_ROOT / "docs"
OUT_M3U8 = SAIDA_DIR / "lista_limpa_funcional.m3u8"
OUT_SQL = REPO_ROOT / "cloudflare-worker-proxy" / "seed_channels.sql"

BLOQUEADOS_PADRAO = (
    "key=aiza",
    "tecnotv.club",
    "bloqueo.mp4",
    "localhost",
    "127.0.0.1",
)

ATTR_RE = re.compile(r'([a-zA-Z0-9_-]+)="([^"]*)"')


def url_proibida(url: str) -> bool:
    u = (url or "").strip().lower()
    if not u or not (u.startswith("http://") or u.startswith("https://")):
        return True
    return any(b in u for b in BLOQUEADOS_PADRAO)


def normalizar_nome(nome: str) -> str:
    return re.sub(r"\s+", " ", (nome or "").strip())


def gerar_uid(nome: str, categoria: str) -> str:
    chave = f"{normalizar_nome(nome).lower()}|{categoria.strip().lower()}"
    return "ch_" + hashlib.sha1(chave.encode("utf-8")).hexdigest()[:10]


def classificar_tipo(categoria: str, nome: str, url: str) -> str:
    txt = f"{categoria} {nome} {url}".lower()
    if any(k in txt for k in ("radio", "rádio", "fm ", " am ", "radiosaovivo", ".mp3", ".aac")):
        return "radio"
    return "tv"


def eh_tv_safe(url: str, tipo: str) -> int:
    u = url.lower()
    if tipo == "radio":
        return 1 if u.startswith("https://") else 0
    if u.startswith("https://") and (".m3u8" in u or "jmvstream" in u or "brasilstream" in u or "logicahost" in u or "pluto.tv" in u):
        return 1
    return 0


def parsear_m3u(caminho: pathlib.Path):
    itens = []
    try:
        linhas = caminho.read_text(encoding="utf-8", errors="ignore").splitlines()
    except Exception:
        return itens

    meta_atual = None
    for linha in linhas:
        s = linha.strip()
        if not s:
            continue
        if s.startswith("#EXTINF:"):
            attrs = dict(ATTR_RE.findall(s))
            nome = s.split(",", 1)[1].strip() if "," in s else attrs.get("tvg-name", "Canal")
            meta_atual = {
                "name": normalizar_nome(nome) or "Canal",
                "category": normalizar_nome(attrs.get("group-title", "Geral")) or "Geral",
                "logo_url": attrs.get("tvg-logo", "").strip(),
                "epg_id": attrs.get("tvg-id", "").strip(),
            }
        elif not s.startswith("#"):
            if meta_atual:
                if not url_proibida(s):
                    meta_atual["stream_url"] = s
                    itens.append(meta_atual)
                meta_atual = None
    return itens


def testar_stream_vivo(url: str) -> bool:
    try:
        req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "CineProTV-Compiler/2.0"})
        with urllib.request.urlopen(req, timeout=4) as resp:
            return 200 <= resp.status < 400
    except urllib.error.HTTPError as e:
        if e.code == 405:
            try:
                req2 = urllib.request.Request(url, method="GET", headers={"User-Agent": "CineProTV-Compiler/2.0"})
                with urllib.request.urlopen(req2, timeout=4) as r2:
                    return 200 <= r2.status < 400
            except Exception:
                return False
        return False
    except Exception:
        return False


def sql_esc(txt: str) -> str:
    return "'" + str(txt or "").replace("'", "''") + "'"


def compilar(offline: bool = False, test_limit: int = 0):
    fontes = []
    for pasta in (SAIDA_DIR, DOCS_DIR):
        if pasta.exists():
            for arq in sorted(pasta.glob("*.m3u*")):
                if arq.name == OUT_M3U8.name:
                    continue
                fontes.append(arq)

    vistos_url = set()
    por_uid = {}

    for arq in fontes:
        for item in parsear_m3u(arq):
            url = item["stream_url"]
            if url in vistos_url:
                continue
            vistos_url.add(url)
            uid = gerar_uid(item["name"], item["category"])
            tipo = classificar_tipo(item["category"], item["name"], url)
            tv_safe = eh_tv_safe(url, tipo)

            if uid not in por_uid:
                por_uid[uid] = {
                    "uid": uid,
                    "name": item["name"][:120],
                    "category": item["category"][:60],
                    "type": tipo,
                    "stream_url": url,
                    "backup_url": "",
                    "logo_url": item["logo_url"][:300],
                    "epg_id": item["epg_id"][:80],
                    "tv_safe": tv_safe,
                }
            elif not por_uid[uid]["backup_url"]:
                # Prioriza HTTPS como principal e guarda alternativa como backup_url
                if url.startswith("https://") and not por_uid[uid]["stream_url"].startswith("https://"):
                    por_uid[uid]["backup_url"] = por_uid[uid]["stream_url"]
                    por_uid[uid]["stream_url"] = url
                    por_uid[uid]["tv_safe"] = tv_safe
                else:
                    por_uid[uid]["backup_url"] = url

    lista = list(por_uid.values())
    lista.sort(key=lambda c: (-c["tv_safe"], 0 if c["stream_url"].startswith("https://") else 1, c["category"], c["name"]))

    if not offline and test_limit != 0 and lista:
        alvo = lista[:test_limit] if test_limit > 0 else lista
        with concurrent.futures.ThreadPoolExecutor(max_workers=20) as pool:
            resultados = list(pool.map(lambda c: testar_stream_vivo(c["stream_url"]), alvo))
        filtrados = [c for c, ok in zip(alvo, resultados) if ok]
        if test_limit > 0:
            filtrados.extend(lista[test_limit:])
        lista = filtrados

    SAIDA_DIR.mkdir(parents=True, exist_ok=True)
    OUT_SQL.parent.mkdir(parents=True, exist_ok=True)

    linhas_m3u = ["#EXTM3U"]
    agora = int(time.time())
    linhas_sql = [
        "-- Seed automático gerado por compilador_listas.py",
        f"-- Total de canais únicos saneados: {len(lista)}",
        "",
    ]

    for idx, ch in enumerate(lista, start=1):
        linhas_m3u.append(
            f'#EXTINF:-1 tvg-id="{ch["epg_id"] or ch["uid"]}" tvg-logo="{ch["logo_url"]}" group-title="{ch["category"]}",{ch["name"]}'
        )
        linhas_m3u.append(ch["stream_url"])
        linhas_sql.append(
            "INSERT INTO channels (uid, name, category, type, stream_url, backup_url, logo_url, epg_id, tv_safe, is_active, fail_count, sort_order, updated_at) "
            f"VALUES ({sql_esc(ch['uid'])}, {sql_esc(ch['name'])}, {sql_esc(ch['category'])}, {sql_esc(ch['type'])}, "
            f"{sql_esc(ch['stream_url'])}, {sql_esc(ch['backup_url'])}, {sql_esc(ch['logo_url'])}, {sql_esc(ch['epg_id'])}, "
            f"{ch['tv_safe']}, 1, 0, {idx}, {agora}) "
            "ON CONFLICT(uid) DO UPDATE SET "
            "name=excluded.name, category=excluded.category, type=excluded.type, "
            "stream_url=excluded.stream_url, backup_url=excluded.backup_url, "
            "logo_url=excluded.logo_url, epg_id=excluded.epg_id, tv_safe=excluded.tv_safe, "
            "sort_order=excluded.sort_order, updated_at=excluded.updated_at;"
        )

    OUT_M3U8.write_text("\n".join(linhas_m3u) + "\n", encoding="utf-8")
    OUT_SQL.write_text("\n".join(linhas_sql) + "\n", encoding="utf-8")
    print(f"[compilador] Fontes lidas: {len(fontes)} | Canais únicos gerados: {len(lista)}")
    print(f"[compilador] M3U8: {OUT_M3U8}")
    print(f"[compilador] SQL:  {OUT_SQL}")
    return len(lista)


def main():
    parser = argparse.ArgumentParser(description="Compilador de Listas IPTV para D1 e M3U8")
    parser.add_argument("--offline", action="store_true", help="Não testa streams na rede (ideal para CI/compilação rápida)")
    parser.add_argument("--test-limit", type=int, default=0, help="Limite de canais para testar via HEAD/GET (0 = todos se online)")
    args = parser.parse_args()
    compilar(offline=args.offline, test_limit=args.test_limit)


if __name__ == "__main__":
    main()
