"""
Sincronização 100% Nuvem: MongoDB Atlas <-> Cloudflare D1 (via API REST).
Projetado para rodar no GitHub Actions sem depender de PC local ligado.

Variáveis de ambiente obrigatórias:
  - MONGO_URI
  - CLOUDFLARE_API_TOKEN
  - CLOUDFLARE_ACCOUNT_ID
  - CLOUDFLARE_D1_DATABASE_ID
Opcional:
  - MONGO_DB_NAME (padrão: cinepro_tv_2026)
"""

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.request
import uuid

COLECOES = ("channels", "live_events", "youtube_sources", "vod_youtube", "audit_logs")
CHAVES_UNICAS = {
    "channels": "uid",
    "live_events": "uid",
    "youtube_sources": "external_id",
    "vod_youtube": "video_id",
    "audit_logs": "id",
}


def d1_query(account_id: str, db_id: str, api_token: str, sql: str, params=None):
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/d1/database/{db_id}/query"
    payload = {"sql": sql}
    if params is not None:
        payload["params"] = params
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        method="POST",
        headers={
            "Authorization": f"Bearer {api_token}",
            "Content-Type": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        if not data.get("success"):
            raise RuntimeError(f"Erro D1 API: {data.get('errors')}")
        res = data.get("result") or []
        return res[0].get("results", []) if res else []


def sincronizar(direction: str, dry_run: bool = False):
    mongo_uri = os.environ.get("MONGO_URI", "").strip()
    cf_token = os.environ.get("CLOUDFLARE_API_TOKEN", "").strip()
    cf_account = os.environ.get("CLOUDFLARE_ACCOUNT_ID", "").strip()
    cf_db = os.environ.get("CLOUDFLARE_D1_DATABASE_ID", "").strip()
    db_name = os.environ.get("MONGO_DB_NAME", "cinepro_tv_2026").strip() or "cinepro_tv_2026"

    faltando = [
        k for k, v in (
            ("MONGO_URI", mongo_uri),
            ("CLOUDFLARE_API_TOKEN", cf_token),
            ("CLOUDFLARE_ACCOUNT_ID", cf_account),
            ("CLOUDFLARE_D1_DATABASE_ID", cf_db),
        ) if not v
    ]
    if faltando:
        print(f"[sync] Variáveis ausentes: {', '.join(faltando)}. Configure os GitHub Secrets antes de executar.")
        return 1

    try:
        from pymongo import MongoClient, UpdateOne
    except ImportError:
        print("[sync] Instale pymongo e dnspython: pip install pymongo dnspython")
        return 1

    client = MongoClient(mongo_uri, serverSelectionTimeoutMS=10000)
    mdb = client[db_name]
    trace_id = str(uuid.uuid4())
    resumo = {}

    if direction == "d1-to-mongo":
        for col in COLECOES:
            rows = d1_query(cf_account, cf_db, cf_token, f"SELECT * FROM {col}")
            key_field = CHAVES_UNICAS[col]
            resumo[col] = len(rows)
            if dry_run or not rows:
                continue
            ops = [
                UpdateOne({key_field: r[key_field]}, {"$set": r}, upsert=True)
                for r in rows if key_field in r
            ]
            if ops:
                mdb[col].bulk_write(ops, ordered=False)
    elif direction == "mongo-to-d1":
        for col in ("channels", "live_events", "youtube_sources"):
            docs = list(mdb[col].find({}, {"_id": 0}))
            resumo[col] = len(docs)
            if dry_run or not docs:
                continue
            if col == "channels":
                for d in docs:
                    d1_query(
                        cf_account, cf_db, cf_token,
                        "INSERT INTO channels (uid, name, category, type, stream_url, backup_url, logo_url, epg_id, tv_safe, is_active, fail_count, sort_order, updated_at) "
                        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) "
                        "ON CONFLICT(uid) DO UPDATE SET name=excluded.name, category=excluded.category, stream_url=excluded.stream_url, backup_url=excluded.backup_url, is_active=excluded.is_active, updated_at=excluded.updated_at",
                        [
                            d.get("uid", ""), d.get("name", ""), d.get("category", "Geral"), d.get("type", "tv"),
                            d.get("stream_url", ""), d.get("backup_url", ""), d.get("logo_url", ""), d.get("epg_id", ""),
                            int(d.get("tv_safe", 1)), int(d.get("is_active", 1)), int(d.get("fail_count", 0)),
                            int(d.get("sort_order", 1000)), int(d.get("updated_at", int(time.time()))),
                        ],
                    )
            elif col == "live_events":
                for d in docs:
                    d1_query(
                        cf_account, cf_db, cf_token,
                        "INSERT INTO live_events (uid, title, sport_category, stream_url, backup_url, poster_url, starts_at, is_active, updated_at) "
                        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) "
                        "ON CONFLICT(uid) DO UPDATE SET title=excluded.title, stream_url=excluded.stream_url, backup_url=excluded.backup_url, is_active=excluded.is_active, updated_at=excluded.updated_at",
                        [
                            d.get("uid", ""), d.get("title", ""), d.get("sport_category", "Esportes"),
                            d.get("stream_url", ""), d.get("backup_url", ""), d.get("poster_url", ""),
                            d.get("starts_at", ""), int(d.get("is_active", 0)), int(d.get("updated_at", int(time.time()))),
                        ],
                    )
            elif col == "youtube_sources":
                for d in docs:
                    d1_query(
                        cf_account, cf_db, cf_token,
                        "INSERT INTO youtube_sources (source_type, external_id, title, category, last_video_id, last_synced_at, is_active) "
                        "VALUES (?, ?, ?, ?, ?, ?, ?) "
                        "ON CONFLICT(external_id) DO UPDATE SET title=excluded.title, category=excluded.category, is_active=excluded.is_active",
                        [
                            d.get("source_type", "channel"), d.get("external_id", ""), d.get("title", ""),
                            d.get("category", "Vídeos"), d.get("last_video_id", ""),
                            int(d.get("last_synced_at", 0)), int(d.get("is_active", 1)),
                        ],
                    )

    if not dry_run:
        d1_query(
            cf_account, cf_db, cf_token,
            "INSERT INTO audit_logs (trace_id, actor, action, entity_type, entity_id, status, details_json, created_at) VALUES (?, 'sync_mongo', ?, 'sync', ?, 'ok', ?, ?)",
            [trace_id, f"sync_{direction}", direction, json.dumps(resumo), int(time.time())],
        )

    print(f"[sync] Concluído ({direction}) | trace_id={trace_id} | resumo={resumo}")
    return 0


def main():
    parser = argparse.ArgumentParser(description="Sincronização MongoDB Atlas <-> Cloudflare D1")
    parser.add_argument("--direction", choices=("d1-to-mongo", "mongo-to-d1"), default="d1-to-mongo")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    sys.exit(sincronizar(args.direction, dry_run=args.dry_run))


if __name__ == "__main__":
    main()
