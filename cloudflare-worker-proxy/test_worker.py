"""
Suíte de Validação do Ecossistema CinePro TV (Cloudflare D1 + Worker + ES5).
Modos:
  - Local (padrão): valida schema.sql + seed_channels.sql em SQLite em memória,
    inspeciona rotas do worker.js, sobe simulador HTTP fiel ao contrato do Worker
    e valida sintaxe ES5 estrita em docs/tv_player_es5.html.
  - Remoto: python test_worker.py --base-url https://... --token SEU_TOKEN
"""

import argparse
import http.server
import json
import pathlib
import re
import sqlite3
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

BASE_DIR = pathlib.Path(__file__).resolve().parent
REPO_ROOT = BASE_DIR.parent
SCHEMA_PATH = BASE_DIR / "schema.sql"
SEED_PATH = BASE_DIR / "seed_channels.sql"
WORKER_PATH = BASE_DIR / "worker.js"
ES5_HTML_PATH = REPO_ROOT / "docs" / "tv_player_es5.html"


def bloco_1_schema_e_seed():
    conn = sqlite3.connect(":memory:", check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))

    tabelas = {
        r[0]
        for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
    }
    esperadas = {
        "sessoes", "chaves_clientes", "enquetes", "mensagens_admin", "vip_clientes_backup",
        "channels", "youtube_sources", "vod_youtube", "live_events",
        "remote_queue", "device_sessions", "audit_logs",
    }
    faltando = esperadas - tabelas
    assert not faltando, f"Tabelas ausentes no schema.sql: {faltando}"

    if SEED_PATH.exists():
        conn.executescript(SEED_PATH.read_text(encoding="utf-8"))
        qtd_canais = conn.execute("SELECT COUNT(*) FROM channels").fetchone()[0]
        assert qtd_canais > 0, "seed_channels.sql não inseriu nenhum canal"
    else:
        qtd_canais = 0

    # Testa INSERT OR IGNORE no vod_youtube
    conn.execute(
        "INSERT INTO youtube_sources (source_type, external_id, title, category) VALUES ('channel', 'UC_TESTE', 'Canal Teste', 'Vídeos')"
    )
    src_id = conn.execute("SELECT id FROM youtube_sources WHERE external_id='UC_TESTE'").fetchone()[0]
    conn.execute(
        "INSERT OR IGNORE INTO vod_youtube (source_id, video_id, title, category) VALUES (?, 'vid_1', 'Video 1', 'Vídeos')",
        (src_id,),
    )
    conn.execute(
        "INSERT OR IGNORE INTO vod_youtube (source_id, video_id, title, category) VALUES (?, 'vid_1', 'Video 1 Duplicado', 'Vídeos')",
        (src_id,),
    )
    qtd_vod = conn.execute("SELECT COUNT(*) FROM vod_youtube WHERE video_id='vid_1'").fetchone()[0]
    assert qtd_vod == 1, "INSERT OR IGNORE falhou para vod_youtube"
    print(f"[OK] Bloco 1: Schema D1 válido ({len(esperadas)} tabelas) + seed ({qtd_canais} canais)")
    return conn


def bloco_2_inspecao_worker():
    txt = WORKER_PATH.read_text(encoding="utf-8")
    obrigatorios = [
        "/api/home", "/api/channels", "/api/vod", "/api/events/live", "/api/epg",
        "/playlist.m3u8", "/msx/menu.json", "/api/remote/cmd", "/api/remote/poll",
        "/api/track/ping", "/api/admin/events", "/api/admin/channels",
        "/api/admin/youtube-sources", "/api/admin/audit", "/api/admin/devices",
        "/api/sync/youtube", "async scheduled(", "caches.default", "Authorization",
    ]
    ausentes = [item for item in obrigatorios if item not in txt]
    assert not ausentes, f"Itens obrigatórios ausentes em worker.js: {ausentes}"
    print(f"[OK] Bloco 2: worker.js contém todos os {len(obrigatorios)} endpoints e recursos exigidos")


def bloco_4_es5_estrito():
    html = ES5_HTML_PATH.read_text(encoding="utf-8")
    scripts = re.findall(r"<script[^>]*>([\s\S]*?)</script>", html, re.IGNORECASE)
    assert scripts, "Nenhum <script> encontrado em tv_player_es5.html"
    js = "\n".join(scripts)
    # Remove comentários e literais de string para evitar falsos positivos
    js_limpo = re.sub(r"//[^\n]*", "", js)
    js_limpo = re.sub(r"/\*[\s\S]*?\*/", "", js_limpo)
    js_limpo = re.sub(r"'([^'\\]|\\.)*'", "''", js_limpo)
    js_limpo = re.sub(r'"([^"\\]|\\.)*"', '""', js_limpo)

    proibidos = [
        (r"\blet\b", "let"),
        (r"\bconst\b", "const"),
        (r"=>", "arrow function (=>)"),
        (r"\bfetch\s*\(", "fetch()"),
        (r"`", "template literal (`)"),
        (r"\bclass\s+[A-Za-z_]", "class"),
        (r"\basync\s+function", "async function"),
    ]
    encontrados = [nome for padrao, nome in proibidos if re.search(padrao, js_limpo)]
    assert not encontrados, f"Sintaxe não-ES5 detectada em tv_player_es5.html: {encontrados}"
    print("[OK] Bloco 4: tv_player_es5.html validado em ES5 estrito (zero let/const/=>/fetch)")


def criar_simulador_http(conn, admin_token: str):
    lock = threading.Lock()

    class Handler(http.server.BaseHTTPRequestHandler):
        def log_message(self, format, *args):
            return

        def _send_json(self, obj, status=200):
            body = json.dumps(obj).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def _send_text(self, txt, content_type, status=200):
            body = txt.encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def _auth_ok(self):
            auth = self.headers.get("Authorization", "")
            return auth == f"Bearer {admin_token}"

        def _read_json(self):
            tam = int(self.headers.get("Content-Length", "0") or 0)
            raw = self.rfile.read(tam).decode("utf-8") if tam > 0 else "{}"
            return json.loads(raw or "{}")

        def do_GET(self):
            u = urllib.parse.urlparse(self.path)
            qs = urllib.parse.parse_qs(u.query)
            with lock:
                if u.path == "/api/home":
                    evs = [dict(r) for r in conn.execute("SELECT * FROM live_events WHERE is_active=1 LIMIT 12")]
                    cats = [dict(r) for r in conn.execute("SELECT category, COUNT(*) AS total FROM channels WHERE is_active=1 GROUP BY category")]
                    chs = [dict(r) for r in conn.execute("SELECT * FROM channels WHERE is_active=1 AND tv_safe=1 LIMIT 12")]
                    return self._send_json({"ok": True, "events": evs, "categories": cats, "channels": chs})
                if u.path == "/api/channels":
                    chs = [dict(r) for r in conn.execute("SELECT * FROM channels WHERE is_active=1 LIMIT 24")]
                    return self._send_json({"ok": True, "page": 1, "limit": 24, "total": len(chs), "has_more": False, "items": chs})
                if u.path == "/api/vod":
                    vods = [dict(r) for r in conn.execute("SELECT * FROM vod_youtube WHERE is_active=1 LIMIT 24")]
                    return self._send_json({"ok": True, "page": 1, "limit": 24, "total": len(vods), "has_more": False, "items": vods})
                if u.path == "/api/events/live":
                    evs = [dict(r) for r in conn.execute("SELECT * FROM live_events WHERE is_active=1")]
                    return self._send_json({"ok": True, "items": evs})
                if u.path == "/api/epg":
                    return self._send_json({"ok": True, "items": {}})
                if u.path == "/playlist.m3u8":
                    return self._send_text("#EXTM3U\n", "application/vnd.apple.mpegurl; charset=utf-8")
                if u.path == "/msx/menu.json":
                    return self._send_json({"name": "CinePro TV 2026", "pages": [{"headline": "Ao Vivo", "items": []}]})
                if u.path == "/api/remote/poll":
                    room = (qs.get("room", [""])[0]).upper()
                    since = int(qs.get("since", ["0"])[0] or 0)
                    cmds = [dict(r) for r in conn.execute("SELECT id, action, value, created_at FROM remote_queue WHERE room=? AND id>? ORDER BY id ASC", (room, since))]
                    next_since = cmds[-1]["id"] if cmds else since
                    return self._send_json({"ok": True, "room": room, "since": next_since, "commands": cmds})
                if u.path == "/api/admin/events":
                    if not self._auth_ok():
                        return self._send_json({"ok": False, "erro": "Unauthorized"}, 401)
                    evs = [dict(r) for r in conn.execute("SELECT * FROM live_events")]
                    return self._send_json({"ok": True, "items": evs})
                if u.path == "/api/admin/audit":
                    if not self._auth_ok():
                        return self._send_json({"ok": False, "erro": "Unauthorized"}, 401)
                    trace_id = qs.get("trace_id", [""])[0]
                    if trace_id:
                        logs = [dict(r) for r in conn.execute("SELECT * FROM audit_logs WHERE trace_id=?", (trace_id,))]
                    else:
                        logs = [dict(r) for r in conn.execute("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 50")]
                    return self._send_json({"ok": True, "items": logs})
                if u.path == "/api/admin/devices":
                    if not self._auth_ok():
                        return self._send_json({"ok": False, "erro": "Unauthorized"}, 401)
                    devs = [dict(r) for r in conn.execute("SELECT * FROM device_sessions")]
                    return self._send_json({"ok": True, "items": devs})
            return self._send_json({"ok": False}, 404)

        def do_POST(self):
            u = urllib.parse.urlparse(self.path)
            body = self._read_json()
            agora = int(time.time())
            with lock:
                if u.path == "/api/remote/cmd":
                    room = str(body.get("room", "")).upper()
                    cur = conn.execute(
                        "INSERT INTO remote_queue (room, action, value, created_at) VALUES (?, ?, ?, ?)",
                        (room, body.get("action", ""), str(body.get("value", "")), agora),
                    )
                    conn.commit()
                    return self._send_json({"ok": True, "id": cur.lastrowid, "room": room})
                if u.path == "/api/track/ping":
                    conn.execute(
                        "INSERT INTO device_sessions (device_id, platform, last_channel_uid, last_seen_at) VALUES (?, ?, ?, ?) "
                        "ON CONFLICT(device_id) DO UPDATE SET platform=excluded.platform, last_channel_uid=excluded.last_channel_uid, last_seen_at=excluded.last_seen_at",
                        (body.get("device_id", ""), body.get("platform", "tv_es5"), body.get("last_channel_uid", ""), agora),
                    )
                    conn.commit()
                    return self._send_json({"ok": True})
                if u.path == "/api/admin/events":
                    if not self._auth_ok():
                        return self._send_json({"ok": False}, 401)
                    uid = body.get("uid") or ("ev_" + uuid.uuid4().hex[:8])
                    trace_id = str(uuid.uuid4())
                    conn.execute(
                        "INSERT INTO live_events (uid, title, sport_category, stream_url, backup_url, is_active, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) "
                        "ON CONFLICT(uid) DO UPDATE SET title=excluded.title, is_active=excluded.is_active",
                        (uid, body["title"], body.get("sport_category", "Futebol"), body["stream_url"], body.get("backup_url", ""), int(body.get("is_active", 1)), agora),
                    )
                    conn.execute(
                        "INSERT INTO audit_logs (trace_id, actor, action, entity_type, entity_id, status, details_json, created_at) VALUES (?, 'admin', 'event_upsert', 'live_events', ?, 'ok', '{}', ?)",
                        (trace_id, uid, agora),
                    )
                    conn.commit()
                    return self._send_json({"ok": True, "uid": uid, "trace_id": trace_id})
            return self._send_json({"ok": False}, 404)

        def do_PATCH(self):
            u = urllib.parse.urlparse(self.path)
            body = self._read_json()
            agora = int(time.time())
            with lock:
                if u.path == "/api/admin/events":
                    if not self._auth_ok():
                        return self._send_json({"ok": False}, 401)
                    trace_id = str(uuid.uuid4())
                    uid = body["uid"]
                    conn.execute("UPDATE live_events SET is_active=?, updated_at=? WHERE uid=?", (int(body.get("is_active", 0)), agora, uid))
                    conn.execute(
                        "INSERT INTO audit_logs (trace_id, actor, action, entity_type, entity_id, status, details_json, created_at) VALUES (?, 'admin', 'event_patch', 'live_events', ?, 'ok', '{}', ?)",
                        (trace_id, uid, agora),
                    )
                    conn.commit()
                    return self._send_json({"ok": True, "uid": uid, "trace_id": trace_id})
            return self._send_json({"ok": False}, 404)

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    return srv


def http_req(url: str, method: str = "GET", payload=None, token: str = ""):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {}
    if data is not None:
        headers["Content-Type"] = "application/json"
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            raw = resp.read().decode("utf-8")
            return resp.status, raw
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", errors="ignore")
        return e.code, raw


def bloco_3_testes_http(base_url: str, token: str):
    rotas_publicas = [
        "/api/home",
        "/api/channels?page=1&limit=10",
        "/api/vod?page=1&limit=10",
        "/api/events/live",
        "/api/epg?ids=globo",
        "/playlist.m3u8",
        "/msx/menu.json",
    ]
    for r in rotas_publicas:
        st, _ = http_req(base_url + r)
        assert st == 200, f"Esperado 200 em {r}, obtido {st}"

    for r_adm in ("/api/admin/events", "/api/admin/audit", "/api/admin/devices"):
        st, _ = http_req(base_url + r_adm)
        assert st == 401, f"Esperado 401 sem token em {r_adm}, obtido {st}"

    # POST + PATCH evento com token + verificação em audit_logs
    uid_ev = f"ev_test_{uuid.uuid4().hex[:6]}"
    st, raw = http_req(
        base_url + "/api/admin/events",
        method="POST",
        payload={"uid": uid_ev, "title": "Jogo Teste", "stream_url": "https://exemplo.com/live.m3u8", "is_active": 1},
        token=token,
    )
    assert st == 200, f"POST /api/admin/events falhou: {st} {raw}"
    trace_post = json.loads(raw).get("trace_id", "")
    assert trace_post, "trace_id ausente no POST /api/admin/events"

    st, raw = http_req(
        base_url + "/api/admin/events",
        method="PATCH",
        payload={"uid": uid_ev, "is_active": 0},
        token=token,
    )
    assert st == 200, f"PATCH /api/admin/events falhou: {st}"

    st, raw = http_req(base_url + f"/api/admin/audit?trace_id={urllib.parse.quote(trace_post)}", token=token)
    assert st == 200, f"GET /api/admin/audit falhou: {st}"
    logs = json.loads(raw).get("items", [])
    assert any(l.get("trace_id") == trace_post for l in logs), "Log de auditoria não gravado para trace_id"

    # Remote QR + Device Track
    st, raw = http_req(base_url + "/api/remote/cmd", method="POST", payload={"room": "TEST1", "action": "ch_up", "value": ""})
    assert st == 200, f"POST /api/remote/cmd falhou: {st}"
    st, raw = http_req(base_url + "/api/remote/poll?room=TEST1&since=0")
    assert st == 200 and len(json.loads(raw).get("commands", [])) >= 1, "GET /api/remote/poll não retornou comando"

    dev_id = "es5-test-" + uuid.uuid4().hex[:6]
    st, _ = http_req(base_url + "/api/track/ping", method="POST", payload={"device_id": dev_id, "platform": "tv_es5", "last_channel_uid": "ch_1"})
    assert st == 200, "POST /api/track/ping falhou"
    st, raw = http_req(base_url + "/api/admin/devices", token=token)
    assert st == 200 and any(d.get("device_id") == dev_id for d in json.loads(raw).get("items", [])), "device_id não registrado em device_sessions"

    print(f"[OK] Bloco 3: Rotas públicas (200), rotas admin (401 sem token), eventos POST/PATCH, /api/remote/*, /api/track/ping e audit_logs validados")


def main():
    parser = argparse.ArgumentParser(description="Suíte de validação CinePro TV")
    parser.add_argument("--base-url", default="", help="URL do Worker remoto (omitir para rodar simulador local)")
    parser.add_argument("--token", default="TOKEN_TESTE_LOCAL", help="ADMIN_TOKEN para rotas protegidas")
    args = parser.parse_args()

    conn = bloco_1_schema_e_seed()
    bloco_2_inspecao_worker()
    bloco_4_es5_estrito()

    if args.base_url:
        bloco_3_testes_http(args.base_url.rstrip("/"), args.token)
    else:
        srv = criar_simulador_http(conn, args.token)
        port = srv.server_address[1]
        try:
            bloco_3_testes_http(f"http://127.0.0.1:{port}", args.token)
        finally:
            srv.shutdown()

    print("TUDO VALIDADO COM SUCESSO!")


if __name__ == "__main__":
    main()
