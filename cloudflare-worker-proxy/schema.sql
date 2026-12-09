CREATE TABLE IF NOT EXISTS sessoes (
    sessao_id TEXT PRIMARY KEY,
    chave_cliente TEXT NOT NULL DEFAULT 'VISITANTE',
    app TEXT NOT NULL,
    ip TEXT NOT NULL,
    cidade TEXT NOT NULL DEFAULT '',
    regiao TEXT NOT NULL DEFAULT '',
    pais TEXT NOT NULL DEFAULT 'BR',
    dispositivo TEXT NOT NULL DEFAULT '',
    item_atual TEXT NOT NULL DEFAULT '',
    iniciado_em INTEGER NOT NULL,
    ultimo_sinal_em INTEGER NOT NULL,
    segundos_totais INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_sessoes_ultimo_sinal ON sessoes(ultimo_sinal_em DESC);
CREATE INDEX IF NOT EXISTS idx_sessoes_chave ON sessoes(chave_cliente);
CREATE INDEX IF NOT EXISTS idx_sessoes_ip ON sessoes(ip);

CREATE TABLE IF NOT EXISTS chaves_clientes (
    chave TEXT PRIMARY KEY,
    nome_cliente TEXT NOT NULL,
    plano TEXT NOT NULL DEFAULT 'TV e Rádio Casa R$ 30',
    max_ips INTEGER NOT NULL DEFAULT 2,
    ativa INTEGER NOT NULL DEFAULT 1,
    pagou INTEGER NOT NULL DEFAULT 0,
    expira_em INTEGER NOT NULL DEFAULT 0,
    criado_em INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS enquetes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sessao_id TEXT NOT NULL,
    chave_cliente TEXT NOT NULL DEFAULT 'VISITANTE',
    app TEXT NOT NULL,
    ip TEXT NOT NULL,
    cidade TEXT NOT NULL DEFAULT '',
    resposta TEXT NOT NULL,
    nota INTEGER DEFAULT 5,
    comentario TEXT DEFAULT '',
    respondido_em INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_enquetes_data ON enquetes(respondido_em DESC);

CREATE TABLE IF NOT EXISTS mensagens_admin (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    texto TEXT NOT NULL,
    link_whatsapp TEXT NOT NULL DEFAULT 'https://wa.me/5511966707293',
    ativa INTEGER NOT NULL DEFAULT 1,
    criado_em INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS vip_clientes_backup (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    payload_json TEXT NOT NULL,
    atualizado_em INTEGER NOT NULL
);

-- ============================================================================
-- ARQUITETURA MULTIPLATAFORMA 100% NUVEM (TV-FIRST + VOD + CONTROLE + AUDIT)
-- ============================================================================

CREATE TABLE IF NOT EXISTS channels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    uid TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Geral',
    type TEXT NOT NULL DEFAULT 'tv' CHECK (type IN ('tv', 'radio')),
    stream_url TEXT NOT NULL,
    backup_url TEXT DEFAULT '',
    logo_url TEXT DEFAULT '',
    epg_id TEXT DEFAULT '',
    tv_safe INTEGER NOT NULL DEFAULT 1,
    is_active INTEGER NOT NULL DEFAULT 1,
    fail_count INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 1000,
    updated_at INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_channels_active_safe_cat_order
    ON channels(is_active, tv_safe, category, sort_order, id);
CREATE INDEX IF NOT EXISTS idx_channels_health
    ON channels(is_active, updated_at ASC);

CREATE TABLE IF NOT EXISTS youtube_sources (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_type TEXT NOT NULL DEFAULT 'channel',
    external_id TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Vídeos',
    last_video_id TEXT DEFAULT '',
    last_synced_at INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS vod_youtube (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_id INTEGER NOT NULL,
    video_id TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Vídeos',
    thumbnail_url TEXT DEFAULT '',
    direct_stream_url TEXT DEFAULT '',
    published_at TEXT DEFAULT '',
    is_active INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (source_id) REFERENCES youtube_sources(id)
);

CREATE INDEX IF NOT EXISTS idx_vod_active_cat_pub
    ON vod_youtube(is_active, category, published_at DESC);

CREATE TABLE IF NOT EXISTS live_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    uid TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    sport_category TEXT NOT NULL DEFAULT 'Esportes',
    stream_url TEXT NOT NULL,
    backup_url TEXT DEFAULT '',
    poster_url TEXT DEFAULT '',
    starts_at TEXT DEFAULT '',
    is_active INTEGER NOT NULL DEFAULT 0,
    updated_at INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_live_events_active
    ON live_events(is_active, starts_at ASC);

CREATE TABLE IF NOT EXISTS remote_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room TEXT NOT NULL,
    action TEXT NOT NULL,
    value TEXT DEFAULT '',
    created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_remote_queue_room_created
    ON remote_queue(room, created_at ASC);

CREATE TABLE IF NOT EXISTS device_sessions (
    device_id TEXT PRIMARY KEY,
    platform TEXT NOT NULL DEFAULT 'tv_es5',
    last_channel_uid TEXT DEFAULT '',
    last_seen_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_device_sessions_seen
    ON device_sessions(last_seen_at DESC);

CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    trace_id TEXT NOT NULL,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL DEFAULT '',
    entity_id TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'ok' CHECK (status IN ('ok', 'error')),
    details_json TEXT DEFAULT '{}',
    created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created
    ON audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_trace
    ON audit_logs(trace_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_status_actor
    ON audit_logs(status, actor, created_at DESC);
