"""
Gerador automatico da Agenda Esportiva do Dia para o CinePro TV.
Filtra APENAS canais gratuitos presentes no catalogo publico do Cine TV Pro
(exclui canais pagos como Premiere, SporTV, Combate, ESPN, Band Sports, UFC, etc.).
"""

from __future__ import annotations

import datetime
import json
import pathlib
import re

BASE_DIR = pathlib.Path(__file__).resolve().parent
DOCS_DIR = BASE_DIR.parent / "docs"
EPG_PATH = DOCS_DIR / "epg_br.json"
SAIDA_PATH = DOCS_DIR / "agenda_esportes.json"

PADRAO_ESPORTE = re.compile(
    r"\b("
    r"futebol|brasileir[aã]o|libertadores|sul-americana|champions|premier|"
    r"copa do brasil|sele[cç][aã]o|jogo|partida|ao vivo.*esport|"
    r"mma|boxe|luta|fight|bellator|wwe|artes marciais|"
    r"f[oó]rmula 1|f1|motogp|stock car|basquete|nba|v[oô]lei|t[eê]nis"
    r")\b",
    re.IGNORECASE,
)

# Bloqueio explicito de canais pagos / PPV que NAO existem no catalogo gratuito
BLOQUEIO_PAGOS = re.compile(
    r"\b(premiere|sportv|sport tv|combate|espn|fox sports|band\s*sports|ufc|conmebol|hbo|max up|telecine|paramount|dazn|star\+)\b",
    re.IGNORECASE,
)

# Mapa de canais gratuitos aceitos (nome parcial no EPG -> nome exibido + numero no catalogo quando conhecido)
CANAIS_GRATUITOS = [
    ("cazetv", "CazéTV (YouTube)", 213),
    ("caze tv", "CazéTV (YouTube)", 213),
    ("canal goat", "Canal GOAT (YouTube)", 212),
    ("jovem pan esportes", "Jovem Pan Esportes (YouTube)", 214),
    ("tnt sports", "TNT Sports Brasil (YouTube)", 215),
    ("red bull", "Red Bull TV", 216),
    ("fightbox", "FightBox (Lutas)", 239),
    ("fite", "FITE 24/7 (Lutas)", 240),
    ("tv brasil", "TV Brasil", 0),
    ("tv cultura", "TV Cultura", 0),
    ("cultura", "TV Cultura", 0),
    ("sbt", "SBT", 0),
    ("record", "Record", 0),
    ("rede tv", "RedeTV!", 0),
    ("redetv", "RedeTV!", 0),
    ("tvt", "TVT", 0),
    ("pluto", "Pluto TV", 0),
]

FUSO_BRT = datetime.timezone(datetime.timedelta(hours=-3))


def mapear_canal_gratuito(canal_id: str):
    cid = str(canal_id or "").lower().strip()
    if BLOQUEIO_PAGOS.search(cid):
        return None
    for chave, nome, num in CANAIS_GRATUITOS:
        if chave in cid:
            return nome, num
    return None


def main() -> int:
    if not EPG_PATH.exists():
        print("[AGENDA] epg_br.json nao encontrado; gerando agenda vazia segura.")
        SAIDA_PATH.write_text(
            json.dumps({"atualizado_em": "", "total": 0, "eventos": []}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        return 0

    dados = json.loads(EPG_PATH.read_text(encoding="utf-8"))
    canais = dados.get("canais", {}) if isinstance(dados, dict) else {}
    eventos = []
    agora = datetime.datetime.now(FUSO_BRT)

    for canal_id, lista in canais.items():
        if not isinstance(lista, list):
            continue
        mapeado = mapear_canal_gratuito(canal_id)
        if not mapeado:
            continue
        nome_canal, num_cat = mapeado
        for item in lista:
            if not isinstance(item, list) or len(item) < 3:
                continue
            ini_ts, fim_ts, titulo = item[0], item[1], str(item[2] or "").strip()
            desc = str(item[3] if len(item) > 3 else "").strip()
            if not titulo:
                continue
            texto_busca = f"{canal_id} {titulo} {desc}"
            if not PADRAO_ESPORTE.search(texto_busca):
                continue
            try:
                dt_ini = datetime.datetime.fromtimestamp(int(ini_ts), tz=FUSO_BRT)
                dt_fim = datetime.datetime.fromtimestamp(int(fim_ts), tz=FUSO_BRT)
            except Exception:
                continue
            ev = {
                "inicio_ts": int(ini_ts),
                "fim_ts": int(fim_ts),
                "hora_inicio": dt_ini.strftime("%H:%M"),
                "hora_fim": dt_fim.strftime("%H:%M"),
                "data": dt_ini.strftime("%d/%m/%Y"),
                "canal": nome_canal,
                "titulo": titulo[:120],
                "resumo": desc.replace("\n", " ")[:160],
            }
            if num_cat:
                ev["num_catalogo"] = num_cat
            eventos.append(ev)

    eventos.sort(key=lambda e: (e["inicio_ts"], e["canal"]))
    unicos = []
    vistos = set()
    for ev in eventos:
        chave = (ev["canal"], ev["titulo"].lower(), ev["inicio_ts"])
        if chave in vistos:
            continue
        vistos.add(chave)
        unicos.append(ev)

    saida = {
        "atualizado_em": agora.strftime("%Y-%m-%dT%H:%M:%S-03:00"),
        "filtro": "somente_canais_gratuitos_catalogo",
        "total": len(unicos),
        "eventos": unicos[:40],
    }
    SAIDA_PATH.write_text(json.dumps(saida, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[AGENDA] Gerado docs/agenda_esportes.json com {len(unicos)} eventos gratuitos (exibindo {len(saida['eventos'])}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
