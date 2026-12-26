"""
Gerador automatico da Agenda Esportiva do Dia para o CinePro TV.
Le o guia real brasileiro (docs/epg_br.json) sem chaves pagas e salva
os eventos de futebol, lutas, esportes a motor e outros em docs/agenda_esportes.json.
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
    r"ufc|mma|boxe|luta|combate|fight|bellator|wwe|artes marciais|"
    r"f[oó]rmula 1|f1|motogp|stock car|basquete|nba|v[oô]lei|t[eê]nis|"
    r"sportv|espn|fox sports|tnt sports|band sports|premiere"
    r")\b",
    re.IGNORECASE,
)

FUSO_BRT = datetime.timezone(datetime.timedelta(hours=-3))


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
            eventos.append(
                {
                    "inicio_ts": int(ini_ts),
                    "fim_ts": int(fim_ts),
                    "hora_inicio": dt_ini.strftime("%H:%M"),
                    "hora_fim": dt_fim.strftime("%H:%M"),
                    "data": dt_ini.strftime("%d/%m/%Y"),
                    "canal": str(canal_id),
                    "titulo": titulo[:120],
                    "resumo": desc.replace("\n", " ")[:160],
                }
            )

    eventos.sort(key=lambda e: (e["inicio_ts"], e["canal"]))
    # Remover duplicatas exatas (mesmo canal + titulo + horario)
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
        "total": len(unicos),
        "eventos": unicos[:80],
    }
    SAIDA_PATH.write_text(json.dumps(saida, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[AGENDA] Gerado docs/agenda_esportes.json com {len(unicos)} eventos (exibindo {len(saida['eventos'])}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
