/**
 * CinePro TV & RádioPro — Ponte Nuvem + Painel de Telemetria (IP e Tempo Conectado)
 * Cloudflare Workers + Banco Gratuito D1
 */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Admin-Senha",
  "Access-Control-Expose-Headers": "*",
};

function obterCorsHeaders(request, env, forcePublic = false) {
  if (forcePublic) {
    return { ...CORS_HEADERS };
  }
  const reqOrigin = request && request.headers ? (request.headers.get("Origin") || "") : "";
  const allowed = (env && env.ALLOWED_ORIGIN) ? String(env.ALLOWED_ORIGIN).trim() : "*";
  let originOut = "*";
  if (allowed && allowed !== "*") {
    if (!reqOrigin) {
      originOut = allowed;
    } else if (
      reqOrigin === allowed ||
      reqOrigin.startsWith("http://localhost:") ||
      reqOrigin.startsWith("http://127.0.0.1:") ||
      reqOrigin === "null"
    ) {
      originOut = reqOrigin;
    } else {
      originOut = allowed;
    }
  }
  return {
    "Access-Control-Allow-Origin": originOut,
    "Access-Control-Allow-Methods": "GET, POST, PATCH, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Admin-Senha",
    "Access-Control-Expose-Headers": "*",
    "Vary": "Origin",
  };
}

function respostaCors(body, status = 200, extraHeaders = {}, request = null, env = null, forcePublic = true) {
  const cors = obterCorsHeaders(request, env, forcePublic);
  return new Response(body, {
    status,
    headers: {
      ...cors,
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function respostaJson(obj, status = 200, request = null, env = null, forcePublic = false) {
  return respostaCors(JSON.stringify(obj), status, {
    "Content-Type": "application/json; charset=utf-8",
  }, request, env, forcePublic);
}

const EDGE_CACHE_VER = "v3_audit";

async function comEdgeCache(request, ttlSegundos, gerarFn) {
  if (request.method !== "GET" || typeof caches === "undefined" || !caches.default) {
    return await gerarFn();
  }
  const cache = caches.default;
  const u = new URL(request.url);
  u.searchParams.set("_cv", EDGE_CACHE_VER);
  const cacheKey = new Request(u.toString(), { method: "GET" });
  const hit = await cache.match(cacheKey);
  if (hit) {
    return hit;
  }
  const resp = await gerarFn();
  if (resp && resp.status === 200) {
    const clone = new Response(resp.body, resp);
    clone.headers.set("Cache-Control", `public, max-age=${ttlSegundos}, s-maxage=${ttlSegundos}`);
    try {
      await cache.put(cacheKey, clone.clone());
    } catch (_) {}
    return clone;
  }
  return resp;
}

function gerarTraceId() {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
  } catch (_) {}
  return "tr_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
}

async function registrarAuditoria(env, { traceId, actor, action, entityType = "", entityId = "", status = "ok", details = {} }) {
  if (!env || !env.DB) return;
  try {
    const agora = Math.floor(Date.now() / 1000);
    await env.DB.prepare(
      `INSERT INTO audit_logs (trace_id, actor, action, entity_type, entity_id, status, details_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        String(traceId || gerarTraceId()).slice(0, 64),
        String(actor || "system").slice(0, 40),
        String(action || "unknown").slice(0, 80),
        String(entityType || "").slice(0, 40),
        String(entityId || "").slice(0, 80),
        status === "error" ? "error" : "ok",
        JSON.stringify(details || {}).slice(0, 2000),
        agora
      )
      .run();
  } catch (_) {}
}

function ehHostPrivado(hostname) {
  const h = (hostname || "").toLowerCase();
  if (!h) return true;
  if (h === "localhost" || h.endsWith(".local")) return true;
  if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(h)) return true;
  const m172 = h.match(/^172\.(\d+)\./);
  if (m172 && Number(m172[1]) >= 16 && Number(m172[1]) <= 31) return true;
  return false;
}

function obterHeadersOrigem(targetUrl) {
  const parsed = new URL(targetUrl);
  const lower = targetUrl.toLowerCase();
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    Accept: "*/*",
    Referer: `${parsed.origin}/`,
    Origin: parsed.origin,
  };

  if (
    lower.includes("pluto.tv") ||
    lower.includes("plutotv.net") ||
    lower.includes("jmp2.uk")
  ) {
    headers.Origin = "https://pluto.tv";
    headers.Referer = "https://pluto.tv/";
  }

  return headers;
}

function reescreverUrl(link, baseUrl, workerProxyBase) {
  try {
    const abs = new URL(link, baseUrl).toString();
    return `${workerProxyBase}?url=${encodeURIComponent(abs)}`;
  } catch {
    return link;
  }
}

function detectarDispositivo(ua) {
  const txt = (ua || "").toLowerCase();
  if (/tizen|web0s|webos|smart-tv|smarttv|bravia|viera|philips|roku|crkey/.test(txt)) {
    return "Smart TV";
  }
  if (/aft|fire tv|mi box|mibox|android tv|googletv/.test(txt)) return "TV Box / Android TV";
  if (/iphone|ipad|ipod/.test(txt)) return "iPhone / iPad";
  if (/android/.test(txt)) return "Celular Android";
  if (/windows/.test(txt)) return "Computador Windows";
  if (/macintosh|mac os/.test(txt)) return "Mac";
  if (/linux/.test(txt)) return "Linux";
  return "Navegador Web";
}

function validarAdminBearer(request, env) {
  const esperada = (env && (env.ADMIN_TOKEN || env.ADMIN_SENHA))
    ? String(env.ADMIN_TOKEN || env.ADMIN_SENHA)
    : "";
  if (!esperada) return false;
  const auth = request.headers.get("Authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) {
    const token = auth.slice(7).trim();
    if (token && token === esperada) return true;
  }
  const xSenha = request.headers.get("X-Admin-Senha") || "";
  if (xSenha && xSenha === esperada) return true;
  return false;
}

function validarAdmin(request, env, urlObj) {
  const esperada = (env && (env.ADMIN_SENHA || env.ADMIN_TOKEN))
    ? String(env.ADMIN_SENHA || env.ADMIN_TOKEN)
    : "";
  if (!esperada) return false;
  const auth = request.headers.get("Authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ") && auth.slice(7).trim() === esperada) {
    return true;
  }
  const recebida =
    request.headers.get("X-Admin-Senha") ||
    (urlObj ? urlObj.searchParams.get("senha") : "") ||
    "";
  return recebida === esperada;
}

async function tratarPing(request, env, reqUrl) {
  if (!env || !env.DB) {
    return respostaJson({ ok: false, erro: "Banco D1 não configurado" }, 500);
  }

  let dados = {};
  if (request.method === "POST") {
    try {
      const txt = await request.text();
      if (txt) dados = JSON.parse(txt);
    } catch {
      dados = {};
    }
  } else {
    dados = {
      sessao_id: reqUrl.searchParams.get("sessao_id"),
      app: reqUrl.searchParams.get("app"),
      item_atual: reqUrl.searchParams.get("item_atual"),
      chave_cliente: reqUrl.searchParams.get("chave_cliente"),
    };
  }

  const sessaoId = String(dados.sessao_id || "").trim().slice(0, 80);
  if (!sessaoId) {
    return respostaJson({ ok: false, erro: "sessao_id obrigatório" }, 400);
  }

  const app = String(dados.app || "cinepro-tv").trim().slice(0, 40);
  const itemAtual = String(dados.item_atual || "Navegando").trim().slice(0, 120);
  const chaveBruta = String(dados.chave_cliente || "VISITANTE").trim().toUpperCase().slice(0, 40);
  const chaveCliente = chaveBruta || "VISITANTE";

  const ip =
    request.headers.get("CF-Connecting-IP") ||
    (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim() ||
    "0.0.0.0";
  const cf = request.cf || {};
  const cidade = String(cf.city || "").slice(0, 60);
  const regiao = String(cf.regionCode || "").slice(0, 20);
  const pais = String(cf.country || "BR").slice(0, 10);
  const dispositivo = detectarDispositivo(request.headers.get("User-Agent"));
  const agora = Math.floor(Date.now() / 1000);

  const existente = await env.DB.prepare(
    "SELECT ultimo_sinal_em, segundos_totais FROM sessoes WHERE sessao_id = ?"
  )
    .bind(sessaoId)
    .first();

  let segundosTotais = 0;
  if (existente) {
    const ultimo = Number(existente.ultimo_sinal_em || agora);
    const delta = Math.min(Math.max(agora - ultimo, 0), 120);
    segundosTotais = Number(existente.segundos_totais || 0) + delta;

    await env.DB.prepare(
      `UPDATE sessoes
       SET chave_cliente = ?, app = ?, ip = ?, cidade = ?, regiao = ?, pais = ?,
           dispositivo = ?, item_atual = ?, ultimo_sinal_em = ?, segundos_totais = ?
       WHERE sessao_id = ?`
    )
      .bind(
        chaveCliente,
        app,
        ip,
        cidade,
        regiao,
        pais,
        dispositivo,
        itemAtual,
        agora,
        segundosTotais,
        sessaoId
      )
      .run();
  } else {
    await env.DB.prepare(
      `INSERT INTO sessoes (
         sessao_id, chave_cliente, app, ip, cidade, regiao, pais,
         dispositivo, item_atual, iniciado_em, ultimo_sinal_em, segundos_totais
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`
    )
      .bind(
        sessaoId,
        chaveCliente,
        app,
        ip,
        cidade,
        regiao,
        pais,
        dispositivo,
        itemAtual,
        agora,
        agora
      )
      .run();
  }

  // Checagem opcional de chave de cliente cadastrado (controle de telas/IPs, pagamento e prazo)
  let permitido = true;
  let motivo = "";
  let avisoPre = null;
  if (chaveCliente !== "VISITANTE") {
    const regChave = await env.DB.prepare(
      "SELECT chave, nome_cliente, max_ips, ativa, pagou, expira_em FROM chaves_clientes WHERE chave = ?"
    )
      .bind(chaveCliente)
      .first();

    if (regChave) {
      if (Number(regChave.ativa) === 0) {
        permitido = false;
        motivo = "Chave suspensa pelo administrador.";
      } else if (Number(regChave.expira_em) > 0 && agora > Number(regChave.expira_em)) {
        permitido = false;
        motivo = "Seu período de teste terminou! Chame o Jonas no WhatsApp para liberar seu acesso completo.";
      } else {
        if (Number(regChave.expira_em) > 0) {
          const restante = Number(regChave.expira_em) - agora;
          if (restante <= 7200) { // 2 horas (7200 segundos) até encerrar o teste
            avisoPre = {
              restante_seg: restante,
              motivo: "Atenção: seu tempo de teste termina em menos de 2 horas! Chame o Jonas no WhatsApp para não perder o sinal."
            };
          }
        }
        const limite = Number(regChave.max_ips || 2);
        const ativos = await env.DB.prepare(
          `SELECT DISTINCT ip FROM sessoes
           WHERE chave_cliente = ? AND ultimo_sinal_em >= ?`
        )
          .bind(chaveCliente, agora - 180)
          .all();
        const ipsAtivos = (ativos.results || []).map((r) => r.ip);
        if (ipsAtivos.length > limite && !ipsAtivos.slice(0, limite).includes(ip)) {
          permitido = false;
          motivo = `Limite de ${limite} IPs simultâneos atingido nesta chave.`;
        }
      }
    }
  }

  let msgAdmin = null;
  try {
    const regMsg = await env.DB.prepare(
      "SELECT id, texto, link_whatsapp FROM mensagens_admin WHERE ativa = 1 ORDER BY criado_em DESC LIMIT 1"
    ).first();
    if (regMsg) {
      msgAdmin = {
        id: regMsg.id,
        texto: regMsg.texto,
        link: regMsg.link_whatsapp || "https://wa.me/5511966707293"
      };
    }
  } catch (_) {}

  return respostaJson({
    ok: true,
    ip,
    cidade,
    pais,
    segundos_totais: segundosTotais,
    permitido,
    motivo,
    aviso_pre: avisoPre,
    mensagem_admin: msgAdmin,
  });
}

async function tratarMonitorApi(request, env, reqUrl) {
  if (!validarAdmin(request, env, reqUrl)) {
    return respostaJson({ ok: false, erro: "Senha de administrador incorreta." }, 401);
  }
  if (!env || !env.DB) {
    return respostaJson({ ok: false, erro: "Banco D1 não configurado." }, 500);
  }

  const agora = Math.floor(Date.now() / 1000);
  const limiteOnline = agora - 120; // Últimos 2 minutos = conectado agora
  const inicioDia = agora - 86400;  // Últimas 24 horas

  const [resumoOnline, resumoHoje, resumoTotal, resSessoes, resChaves, resTotalEnquetes, resEnquetes] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS qtd FROM sessoes WHERE ultimo_sinal_em >= ?")
      .bind(limiteOnline)
      .first(),
    env.DB.prepare("SELECT COUNT(DISTINCT ip) AS qtd FROM sessoes WHERE ultimo_sinal_em >= ?")
      .bind(inicioDia)
      .first(),
    env.DB.prepare("SELECT COUNT(*) AS qtd FROM sessoes").first(),
    env.DB.prepare(
      `SELECT s.sessao_id, s.chave_cliente, s.app, s.ip, s.cidade, s.regiao, s.pais,
              s.dispositivo, s.item_atual, s.iniciado_em, s.ultimo_sinal_em, s.segundos_totais,
              c.nome_cliente, c.pagou, c.expira_em, c.ativa
       FROM sessoes s
       LEFT JOIN chaves_clientes c ON s.chave_cliente = c.chave
       ORDER BY s.ultimo_sinal_em DESC
       LIMIT 120`
    ).all(),
    env.DB.prepare(
      `SELECT c.chave, c.nome_cliente, c.plano, c.max_ips, c.ativa, c.pagou, c.expira_em, c.criado_em,
              (SELECT COUNT(DISTINCT s.ip) FROM sessoes s
               WHERE s.chave_cliente = c.chave AND s.ultimo_sinal_em >= ?) AS ips_online,
              (SELECT COALESCE(SUM(s.segundos_totais), 0) FROM sessoes s
               WHERE s.chave_cliente = c.chave) AS segundos_acumulados
       FROM chaves_clientes c
       ORDER BY c.criado_em DESC`
    )
      .bind(limiteOnline)
      .all(),
    env.DB.prepare("SELECT COUNT(*) AS qtd FROM enquetes").first(),
    env.DB.prepare(
      `SELECT id, sessao_id, chave_cliente, app, ip, cidade, resposta, nota, comentario, respondido_em
       FROM enquetes
       ORDER BY respondido_em DESC
       LIMIT 50`
    ).all(),
  ]);

  const listaChaves = resChaves.results || [];
  let msgAdminAtiva = null;
  try {
    msgAdminAtiva = await env.DB.prepare(
      "SELECT id, texto, link_whatsapp, criado_em FROM mensagens_admin WHERE ativa = 1 ORDER BY criado_em DESC LIMIT 1"
    ).first();
  } catch (_) {}

  return respostaJson({
    ok: true,
    agora,
    resumo: {
      online_agora: Number(resumoOnline?.qtd || 0),
      ips_unicos_24h: Number(resumoHoje?.qtd || 0),
      total_sessoes: Number(resumoTotal?.qtd || 0),
      chaves_ativas: listaChaves.filter((c) => Number(c.ativa) === 1).length,
      pagos_ativos: listaChaves.filter((c) => Number(c.pagou) === 1).length,
      total_enquetes: Number(resTotalEnquetes?.qtd || 0),
    },
    sessoes: resSessoes.results || [],
    chaves: listaChaves,
    enquetes: resEnquetes.results || [],
    mensagem_ativa: msgAdminAtiva,
  });
}

async function tratarMensagemAdminApi(request, env, reqUrl) {
  if (!validarAdmin(request, env, reqUrl)) {
    return respostaJson({ ok: false, erro: "Senha de administrador incorreta." }, 401);
  }
  if (!env || !env.DB) {
    return respostaJson({ ok: false, erro: "Banco D1 não configurado." }, 500);
  }

  try {
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS mensagens_admin (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         texto TEXT NOT NULL,
         link_whatsapp TEXT NOT NULL DEFAULT 'https://wa.me/5511966707293',
         ativa INTEGER NOT NULL DEFAULT 1,
         criado_em INTEGER NOT NULL
       )`
    ).run();
  } catch (_) {}

  let body = {};
  try {
    body = await request.json();
  } catch {
    return respostaJson({ ok: false, erro: "JSON inválido." }, 400);
  }

  const acao = String(body.acao || "salvar");
  if (acao === "desativar") {
    await env.DB.prepare("UPDATE mensagens_admin SET ativa = 0").run();
    return respostaJson({ ok: true, mensagem: "Mensagem desativada das telas." });
  }

  const texto = String(body.texto || "").trim().slice(0, 300);
  const link = String(body.link || "https://wa.me/5511966707293").trim().slice(0, 200);

  if (!texto) {
    return respostaJson({ ok: false, erro: "O texto da mensagem é obrigatório." }, 400);
  }

  const agora = Math.floor(Date.now() / 1000);
  await env.DB.prepare("UPDATE mensagens_admin SET ativa = 0").run();
  await env.DB.prepare(
    "INSERT INTO mensagens_admin (texto, link_whatsapp, ativa, criado_em) VALUES (?, ?, 1, ?)"
  )
    .bind(texto, link, agora)
    .run();

  return respostaJson({ ok: true, mensagem: "Mensagem transmitida com sucesso para todas as telas!" });
}

async function tratarEnqueteApi(request, env) {
  if (!env || !env.DB) {
    return respostaJson({ ok: false, erro: "Banco D1 não configurado." }, 500);
  }
  let body = {};
  try {
    body = await request.json();
  } catch {
    return respostaJson({ ok: false, erro: "JSON inválido." }, 400);
  }

  const sessaoId = String(body.sessao_id || "").trim().slice(0, 80);
  const chaveCliente = String(body.chave_cliente || "VISITANTE").trim().toUpperCase().slice(0, 40);
  const app = String(body.app || "cinepro-tv").trim().slice(0, 40);
  const resposta = String(body.resposta || "").trim().slice(0, 200);
  const nota = Math.max(1, Math.min(5, parseInt(body.nota || "5", 10) || 5));
  const comentario = String(body.comentario || "").trim().slice(0, 500);

  if (!resposta) {
    return respostaJson({ ok: false, erro: "Resposta da enquete é obrigatória." }, 400);
  }

  const ip =
    request.headers.get("CF-Connecting-IP") ||
    (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim() ||
    "0.0.0.0";
  const cf = request.cf || {};
  const cidade = String(cf.city || "").slice(0, 60);
  const agora = Math.floor(Date.now() / 1000);

  await env.DB.prepare(
    `INSERT INTO enquetes (sessao_id, chave_cliente, app, ip, cidade, resposta, nota, comentario, respondido_em)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(sessaoId, chaveCliente, app, ip, cidade, resposta, nota, comentario, agora)
    .run();

  return respostaJson({ ok: true, mensagem: "Enquete registrada com sucesso no banco de dados!" });
}

async function tratarChavesApi(request, env, reqUrl) {
  if (!validarAdmin(request, env, reqUrl)) {
    return respostaJson({ ok: false, erro: "Senha de administrador incorreta." }, 401);
  }
  let body = {};
  try {
    body = await request.json();
  } catch {
    return respostaJson({ ok: false, erro: "JSON inválido." }, 400);
  }

  const acao = String(body.acao || "salvar");
  if (acao === "limpar_antigas") {
    const limite = Math.floor(Date.now() / 1000) - 86400 * 7;
    await env.DB.prepare("DELETE FROM sessoes WHERE ultimo_sinal_em < ?").bind(limite).run();
    return respostaJson({ ok: true, mensagem: "Sessões com mais de 7 dias removidas." });
  }

  const chave = String(body.chave || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 40);
  if (!chave) {
    return respostaJson({ ok: false, erro: "Informe um código de chave válido (ex: CLI001)." }, 400);
  }

  if (acao === "excluir") {
    await env.DB.prepare("DELETE FROM chaves_clientes WHERE chave = ?").bind(chave).run();
    return respostaJson({ ok: true, mensagem: `Chave ${chave} excluída.` });
  }

  if (acao === "alternar") {
    const atual = await env.DB.prepare("SELECT ativa FROM chaves_clientes WHERE chave = ?").bind(chave).first();
    const nova = atual && Number(atual.ativa) === 1 ? 0 : 1;
    await env.DB.prepare("UPDATE chaves_clientes SET ativa = ? WHERE chave = ?").bind(nova, chave).run();
    return respostaJson({ ok: true, ativa: nova });
  }

  if (acao === "alternar_pagamento") {
    const atual = await env.DB.prepare("SELECT pagou FROM chaves_clientes WHERE chave = ?").bind(chave).first();
    const novoPagou = atual && Number(atual.pagou) === 1 ? 0 : 1;
    await env.DB.prepare("UPDATE chaves_clientes SET pagou = ? WHERE chave = ?").bind(novoPagou, chave).run();
    return respostaJson({ ok: true, pagou: novoPagou });
  }

  if (acao === "renovar_7d") {
    const agoraRenov = Math.floor(Date.now() / 1000);
    const atual = await env.DB.prepare("SELECT expira_em FROM chaves_clientes WHERE chave = ?").bind(chave).first();
    const base = Math.max(agoraRenov, Number(atual?.expira_em || 0));
    const novoExp = base + 86400 * 7;
    await env.DB.prepare("UPDATE chaves_clientes SET expira_em = ?, ativa = 1 WHERE chave = ?")
      .bind(novoExp, chave)
      .run();
    return respostaJson({ ok: true, expira_em: novoExp });
  }

  if (acao === "renovar_15d") {
    const agoraRenov = Math.floor(Date.now() / 1000);
    const atual = await env.DB.prepare("SELECT expira_em FROM chaves_clientes WHERE chave = ?").bind(chave).first();
    const base = Math.max(agoraRenov, Number(atual?.expira_em || 0));
    const novoExp = base + 86400 * 15;
    await env.DB.prepare("UPDATE chaves_clientes SET expira_em = ?, ativa = 1 WHERE chave = ?")
      .bind(novoExp, chave)
      .run();
    return respostaJson({ ok: true, expira_em: novoExp });
  }

  if (acao === "renovar_30d") {
    const agoraRenov = Math.floor(Date.now() / 1000);
    const atual = await env.DB.prepare("SELECT expira_em FROM chaves_clientes WHERE chave = ?").bind(chave).first();
    const base = Math.max(agoraRenov, Number(atual?.expira_em || 0));
    const novoExp = base + 86400 * 30;
    await env.DB.prepare("UPDATE chaves_clientes SET expira_em = ?, ativa = 1 WHERE chave = ?")
      .bind(novoExp, chave)
      .run();
    return respostaJson({ ok: true, expira_em: novoExp });
  }

  const nome = String(body.nome_cliente || "Cliente").trim().slice(0, 80);
  const plano = String(body.plano || "TV e Rádio Casa R$ 30").trim().slice(0, 80);
  const maxIps = Math.max(1, Math.min(20, parseInt(body.max_ips || "2", 10) || 2));
  const pagou = Number(body.pagou) === 1 ? 1 : 0;
  const prazoHoras = Number(body.prazo_horas ?? 720);
  const agora = Math.floor(Date.now() / 1000);
  const expiraEm = prazoHoras > 0 ? agora + Math.round(prazoHoras * 3600) : 0;

  await env.DB.prepare(
    `INSERT INTO chaves_clientes (chave, nome_cliente, plano, max_ips, ativa, pagou, expira_em, criado_em)
     VALUES (?, ?, ?, ?, 1, ?, ?, ?)
     ON CONFLICT(chave) DO UPDATE SET
       nome_cliente = excluded.nome_cliente,
       plano = excluded.plano,
       max_ips = excluded.max_ips,
       pagou = excluded.pagou,
       expira_em = excluded.expira_em`
  )
    .bind(chave, nome, plano, maxIps, pagou, expiraEm, agora)
    .run();

  return respostaJson({ ok: true, chave, pagou, expira_em: expiraEm });
}

function renderizarPainelHtml() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jonas Digital • Painel ao Vivo (IP, Tempo e Pagamento)</title>
  <style>
    :root {
      --bg: #0c0e12;
      --card: #151922;
      --line: rgba(255,255,255,0.09);
      --ink: #f3f5f8;
      --muted: #98a3b6;
      --accent: #34d399;
      --accent-dark: #06281c;
      --warn: #f59e0b;
      --danger: #f87171;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: var(--bg);
      color: var(--ink);
      font-family: system-ui, -apple-system, Segoe UI, sans-serif;
      line-height: 1.5;
      padding: 20px;
    }
    .wrap { max-width: 1240px; margin: 0 auto; }
    header {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 12px; padding-bottom: 18px; border-bottom: 1px solid var(--line); margin-bottom: 22px;
    }
    h1 { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
    .sub { font-size: 12.5px; color: var(--muted); }
    .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    input, select {
      background: #0f131a; color: var(--ink); border: 1px solid var(--line);
      border-radius: 8px; padding: 9px 12px; font-size: 13.5px;
    }
    button {
      border: none; border-radius: 8px; padding: 8px 12px; font-size: 12.5px;
      font-weight: 700; cursor: pointer; font-family: inherit;
    }
    .btn-main { background: var(--accent); color: var(--accent-dark); }
    .btn-sec { background: #1e2430; color: var(--ink); border: 1px solid var(--line); }
    .btn-danger { background: rgba(248,113,113,0.16); color: var(--danger); }
    .cards {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
      gap: 14px; margin-bottom: 24px;
    }
    .card {
      background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 16px;
    }
    .card-lbl { font-size: 12px; color: var(--muted); font-weight: 600; }
    .card-val { font-size: 28px; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
    .panel {
      background: var(--card); border: 1px solid var(--line); border-radius: 12px;
      padding: 18px; margin-bottom: 22px; overflow-x: auto;
    }
    .panel-head {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
      gap: 10px; margin-bottom: 14px;
    }
    table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 860px; }
    th {
      text-align: left; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em;
      color: var(--muted); padding: 10px 8px; border-bottom: 1px solid var(--line);
    }
    td { padding: 10px 8px; border-bottom: 1px solid var(--line); vertical-align: middle; }
    .pill {
      display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px;
      border-radius: 99px; font-size: 11.5px; font-weight: 700; white-space: nowrap;
    }
    .pill-on { background: rgba(52,211,153,0.14); color: var(--accent); }
    .pill-off { background: rgba(152,163,182,0.14); color: var(--muted); }
    .pill-chave { background: rgba(245,158,11,0.14); color: var(--warn); }
    .pill-no { background: rgba(248,113,113,0.16); color: var(--danger); }
    .login-box {
      max-width: 390px; margin: 70px auto; background: var(--card); border: 1px solid var(--line);
      border-radius: 14px; padding: 26px; display: flex; flex-direction: column; gap: 12px;
    }
    .erro { color: var(--danger); font-size: 13px; min-height: 18px; }
    .hidden { display: none; }
    .mono { font-family: ui-monospace, Consolas, monospace; font-size: 12.5px; }
    .tabs-bar { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
    .tab-btn {
      background: #151922; color: var(--muted); border: 1px solid var(--line);
      padding: 10px 16px; border-radius: 10px; font-size: 13.5px; font-weight: 700; cursor: pointer;
    }
    .tab-btn.active {
      background: rgba(52,211,153,0.16); color: var(--accent); border-color: rgba(52,211,153,0.55);
    }
    .audit-frame {
      width: 100%; height: 680px; border: 1px solid var(--line); border-radius: 12px; background: #0c0e12;
    }
  </style>
</head>
<body>
  <div id="loginView" class="login-box">
    <h1>🔐 Painel Jonas Digital</h1>
    <p class="sub">Digite a senha de administrador para acompanhar IPs conectados, tempo de uso e quem pagou.</p>
    <input type="password" id="senhaInput" placeholder="Senha de administrador">
    <button class="btn-main" id="btnEntrar">Entrar no Painel</button>
    <div id="loginErro" class="erro"></div>
  </div>

  <div id="dashView" class="wrap hidden">
    <header>
      <div>
        <h1>📡 Painel ao Vivo — IP, Tempo &amp; Pagamento</h1>
        <p class="sub">Atualização automática a cada 15 segundos • Banco D1 gratuito</p>
      </div>
      <div class="row">
        <button class="btn-sec" id="btnFiltroOnline">Mostrar: Todos</button>
        <button class="btn-main" id="btnAtualizar">🔄 Atualizar Agora</button>
        <button class="btn-danger" id="btnLimpar">Limpar +7 dias</button>
        <button class="btn-sec" id="btnSair">Sair</button>
      </div>
    </header>

    <div class="tabs-bar">
      <button type="button" class="tab-btn active" id="btnTabClientes" onclick="alternarAbaPainel('clientes')">👥 Aba 1 • Clientes, IPs &amp; Chaves</button>
      <button type="button" class="tab-btn" id="btnTabConexao" onclick="alternarAbaPainel('conexao')">🛡️ Aba 2 • Conexão &amp; Auditor ao Vivo</button>
      <button type="button" class="tab-btn" id="btnTabEventos" onclick="alternarAbaPainel('eventos')">⚡ Aba 3 • Eventos Ao Vivo</button>
      <button type="button" class="tab-btn" id="btnTabAuditoria" onclick="alternarAbaPainel('auditoria')">📱 Aba 4 • IDs &amp; Auditoria</button>
    </div>

    <div id="abaClientesView">
    <div class="cards">
      <div class="card"><div class="card-lbl">Conectados Agora (últimos 2 min)</div><div class="card-val" id="cOnline">0</div></div>
      <div class="card"><div class="card-lbl">IPs Únicos nas últimas 24h</div><div class="card-val" id="cIps">0</div></div>
      <div class="card"><div class="card-lbl">Sessões Registradas</div><div class="card-val" id="cSessoes">0</div></div>
      <div class="card"><div class="card-lbl">Chaves Ativas</div><div class="card-val" id="cChaves">0</div></div>
      <div class="card"><div class="card-lbl">Clientes Pagos</div><div class="card-val" id="cPagos">0</div></div>
      <div class="card"><div class="card-lbl">Enquetes Respondidas</div><div class="card-val" id="cEnquetes">0</div></div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <h2>👥 Usuários Conectados &amp; Histórico Recente</h2>
        <span class="sub" id="statusAtualizacao">Carregando...</span>
      </div>
      <table>
        <thead>
          <tr>
            <th style="width:50px;"># Nº</th>
            <th>Estado</th>
            <th>IP &amp; Local</th>
            <th>Chave / Cliente</th>
            <th>Pagamento</th>
            <th>Sistema &amp; Canal/Rádio</th>
            <th>Aparelho</th>
            <th>Tempo Conectado &amp; Validade</th>
            <th>Último Sinal</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody id="tabelaSessoes"></tbody>
      </table>
    </div>

    <div class="panel" id="painelChavesSec">
      <div class="panel-head">
        <h2>🔑 Chaves de Acesso para Clientes (Controle de Pagamento, Prazo &amp; IPs)</h2>
      </div>
      <div class="row" style="margin-bottom:14px;background:rgba(255,255,255,0.02);padding:12px;border-radius:10px;border:1px solid var(--line);align-items:flex-end;">
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:11px;color:var(--accent);font-weight:700;">⚡ Nº do IP (Lista acima):</label>
          <input type="number" id="numLinhaRapida" min="1" placeholder="Ex: 1" style="width:85px;border-color:rgba(52,211,153,0.4);" title="Digite o número da lista acima para puxar os dados na hora" oninput="puxarDadosPorNumero(this.value)">
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:11px;color:var(--muted);font-weight:700;">Código / Número da Chave:</label>
          <input type="text" id="novaChave" placeholder="Ex: 1 ou CLI01" style="width:140px;">
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:11px;color:var(--muted);font-weight:700;">Nome do Cliente:</label>
          <input type="text" id="novoNome" placeholder="Nome do cliente (ex: Marcos)" style="min-width:180px;">
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:11px;color:var(--muted);font-weight:700;">Plano:</label>
          <input type="text" id="novoPlano" value="TV e Rádio Casa R$ 30" placeholder="Plano" style="width:160px;">
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:11px;color:var(--muted);font-weight:700;">Pagamento:</label>
          <select id="novoPagou" title="Situação de pagamento">
            <option value="1">✅ Já Pagou</option>
            <option value="0">❌ Não Pagou / Em Teste</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:11px;color:var(--muted);font-weight:700;">Validade:</label>
          <select id="novoPrazo" title="Tempo de validade da chave">
            <option value="168" selected>📅 Teste 7 Dias</option>
            <option value="360">📅 Teste 15 Dias</option>
            <option value="720">📅 30 Dias (Mensal)</option>
            <option value="2">⏱️ Teste 2 Horas</option>
            <option value="24">⏱️ Teste 24 Horas</option>
            <option value="0">♾️ Vitalício (Sem vencimento)</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:11px;color:var(--muted);font-weight:700;">Limite IPs:</label>
          <input type="number" id="novoMaxIps" value="2" min="1" max="20" style="width:75px;" title="Limite de IPs simultâneos">
        </div>
        <button class="btn-main" id="btnCriarChave" style="height:38px;">+ Salvar Cadastro</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Chave</th>
            <th>Cliente &amp; Plano</th>
            <th>Pagou?</th>
            <th>IPs Agora / Limite</th>
            <th>Tempo Usado &amp; Validade</th>
            <th>Situação</th>
            <th>Links Prontos e Ações</th>
          </tr>
        </thead>
        <tbody id="tabelaChaves"></tbody>
      </table>
    </div>

    <div class="panel">
      <div class="panel-head">
        <h2>📢 Transmitir Mensagem na Tela de Quem Está Assistindo</h2>
      </div>
      <div style="padding:16px 20px;">
        <p class="sub" style="margin-bottom:12px;">Essa mensagem surge como uma notificação elegante na tela de todos os visitantes e clientes que estão com o player aberto.</p>
        <div id="statusMsgAtiva" style="margin-bottom:12px;padding:10px 14px;border-radius:8px;background:#151922;border:1px solid rgba(255,255,255,0.08);font-size:13px;">
          Carregando status...
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <input type="text" id="inputMsgAdmin" placeholder="Ex: Olá! Como está sua transmissão? Quer ajuda ou liberar mais canais? Fale comigo no WhatsApp!" style="flex:1;min-width:280px;background:#0c0e12;border:1px solid rgba(255,255,255,0.15);color:#fff;padding:10px 14px;border-radius:8px;font-size:13px;">
          <button class="btn" id="btnEnviarMsgAdmin" style="background:#34d399;color:#06281c;font-weight:700;">🚀 Enviar para as Telas</button>
          <button class="btn-danger" id="btnDesativarMsgAdmin">✕ Apagar / Desativar</button>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <h2>📊 Respostas da Enquete ("Gostou do Aplicativo?")</h2>
      </div>
      <table>
        <thead>
          <tr>
            <th>Data &amp; Hora</th>
            <th>IP &amp; Local</th>
            <th>Chave / Cliente</th>
            <th>Sistema</th>
            <th>Avaliação / Resposta</th>
            <th>Nota</th>
          </tr>
        </thead>
        <tbody id="tabelaEnquetes"></tbody>
      </table>
    </div>
    </div>

    <div id="abaConexaoView" class="hidden">
      <div class="cards">
        <div class="card"><div class="card-lbl">Sua Conexão (Ping Real)</div><div class="card-val" id="audPingMs">-- ms</div></div>
        <div class="card"><div class="card-lbl">MongoDB Atlas</div><div class="card-val" id="audMongoMs">-- ms</div></div>
        <div class="card"><div class="card-lbl">Streams Testados</div><div class="card-val" id="audStreams">--</div></div>
        <div class="card"><div class="card-lbl">Status do Auditor</div><div class="card-val" id="audStatusGeral" style="font-size:20px;">Aguardando</div></div>
      </div>
      <div class="panel">
        <div class="panel-head">
          <h2>🛡️ Conexão &amp; Auditor ao Vivo (Camila, Lucas e Marcos)</h2>
          <div class="row">
            <button type="button" class="btn-main" id="btnRodarAuditoriaAba" onclick="executarAuditoriaNaAba()">🔄 Executar Auditoria Completa Agora</button>
            <a href="https://agente-whatsapp-jonas.onrender.com/escala" target="_blank" rel="noopener" class="btn-sec" style="text-decoration:none;padding:8px 12px;border-radius:8px;font-size:12.5px;font-weight:700;">💰 Custos &amp; Escala</a>
            <a href="https://agente-whatsapp-jonas.onrender.com/auditor" target="_blank" rel="noopener" class="btn-sec" style="text-decoration:none;padding:8px 12px;border-radius:8px;font-size:12.5px;font-weight:700;">🛡️ Abrir Quadro Completo</a>
          </div>
        </div>
        <div id="audAgentesBox" class="sub" style="margin-bottom:14px;">Clique em "Executar Auditoria Completa Agora" ou abra esta aba para testar a conexão e os 3 agentes em tempo real.</div>
        <iframe id="iframeAuditorNuvem" class="audit-frame" data-src="https://agente-whatsapp-jonas.onrender.com/auditor" title="Quadro do Auditor ao Vivo"></iframe>
      </div>
    </div>

    <div id="abaEventosView" class="hidden">
      <div class="panel">
        <div class="panel-head">
          <h2>⚡ Eventos Ao Vivo (1 Clique Liga/Desliga + URL Reserva)</h2>
          <button type="button" class="btn-sec" onclick="carregarEventosAdmin()">🔄 Atualizar Eventos</button>
        </div>
        <div class="row" style="margin-bottom:14px;background:rgba(255,255,255,0.02);padding:12px;border-radius:10px;border:1px solid var(--line);align-items:flex-end;">
          <input type="text" id="evTitulo" placeholder="Título (ex: Brasileirão - Jogo 1)" style="min-width:210px;">
          <input type="text" id="evCat" value="Futebol" placeholder="Esporte/Cat" style="width:130px;">
          <input type="text" id="evUrl" placeholder="URL Stream Principal (.m3u8)" style="min-width:240px;flex:1;">
          <input type="text" id="evBackup" placeholder="URL Reserva (Opcional)" style="min-width:200px;flex:1;">
          <button type="button" class="btn-main" onclick="criarEventoAdmin()">+ Criar Evento</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Status</th>
              <th>Título &amp; Categoria</th>
              <th>URL Principal</th>
              <th>URL Reserva</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody id="tabelaEventosAdmin"></tbody>
        </table>
      </div>
    </div>

    <div id="abaAuditoriaView" class="hidden">
      <div class="panel">
        <div class="panel-head">
          <h2>📱 Dispositivos Rastreados (device_sessions)</h2>
          <button type="button" class="btn-sec" onclick="carregarDevicesEAudit()">🔄 Atualizar IDs &amp; Logs</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Device ID</th>
              <th>Plataforma</th>
              <th>Último Canal UID</th>
              <th>Visto por Último</th>
            </tr>
          </thead>
          <tbody id="tabelaDevicesAdmin"></tbody>
        </table>
      </div>
      <div class="panel">
        <div class="panel-head">
          <h2>📜 Auditoria Robusta (audit_logs)</h2>
          <div class="row">
            <input type="text" id="filtroTraceId" placeholder="Filtrar trace_id..." style="width:200px;">
            <select id="filtroAuditStatus">
              <option value="">Todos Status</option>
              <option value="ok">ok</option>
              <option value="error">error</option>
            </select>
            <button type="button" class="btn-main" onclick="carregarDevicesEAudit()">Filtrar</button>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Trace ID</th>
              <th>Ator</th>
              <th>Ação</th>
              <th>Entidade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody id="tabelaAuditAdmin"></tbody>
        </table>
      </div>
    </div>
  </div>

  <script>
    let senhaAtual = sessionStorage.getItem('jonas_admin_senha') || '';
    let apenasOnline = false;
    let timerAuto = null;
    let ultimasSessoes = [];

    function preencherCadastroPeloNumero(num) {
      num = parseInt(num, 10);
      if (!num || !ultimasSessoes || !ultimasSessoes[num - 1]) return;
      const s = ultimasSessoes[num - 1];
      const codSugerido = s.chave_cliente !== 'VISITANTE' ? s.chave_cliente : ('CLI' + String(num).padStart(2, '0'));
      const campoNum = document.getElementById('numLinhaRapida');
      if (campoNum) campoNum.value = num;
      document.getElementById('novaChave').value = codSugerido;
      const loc = [s.cidade, s.regiao].filter(Boolean).join(' - ');
      const disp = s.dispositivo ? ' • ' + s.dispositivo : '';
      document.getElementById('novoNome').value = s.nome_cliente || ('Cliente #' + num + (loc ? ' (' + loc + disp + ')' : disp));
      
      const el = document.getElementById('novaChave');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
    }

    function puxarDadosPorNumero(val) {
      const num = parseInt(val, 10);
      if (!num || isNaN(num)) return;
      if (!ultimasSessoes || !ultimasSessoes[num - 1]) return;
      preencherCadastroPeloNumero(num);
    }

    function fmtDuracao(seg) {
      const s = Math.max(0, Number(seg || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const r = s % 60;
      if (h > 0) return h + 'h ' + String(m).padStart(2, '0') + 'm';
      if (m > 0) return m + 'm ' + String(r).padStart(2, '0') + 's';
      return r + 's';
    }

    function fmtRelativo(agora, ts) {
      const diff = Math.max(0, agora - Number(ts || agora));
      if (diff <= 15) return 'agora mesmo';
      if (diff < 60) return 'há ' + diff + 's';
      if (diff < 3600) return 'há ' + Math.floor(diff / 60) + ' min';
      if (diff < 86400) return 'há ' + Math.floor(diff / 3600) + 'h';
      return 'há ' + Math.floor(diff / 86400) + 'd';
    }

    function fmtPrazo(agora, expiraEm, chave) {
      if (chave === 'VISITANTE') return 'Demo livre';
      const exp = Number(expiraEm || 0);
      if (!exp) return '♾️ Vitalício';
      const diff = exp - agora;
      if (diff <= 0) return '⚠️ Vencido';
      if (diff < 3600) return 'Vence em ' + Math.ceil(diff / 60) + ' min';
      if (diff < 86400) return 'Vence em ' + Math.ceil(diff / 3600) + 'h';
      return 'Vence em ' + Math.ceil(diff / 86400) + ' dias';
    }

    function esc(txt) {
      return String(txt || '').replace(/[&<>"']/g, function(c) {
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
      });
    }

    async function carregarPainel() {
      const resp = await fetch('/api/monitor', {
        headers: { 'X-Admin-Senha': senhaAtual }
      });
      if (resp.status === 401) {
        sessionStorage.removeItem('jonas_admin_senha');
        document.getElementById('dashView').classList.add('hidden');
        document.getElementById('loginView').classList.remove('hidden');
        document.getElementById('loginErro').textContent = 'Senha incorreta.';
        return false;
      }
      const data = await resp.json();
      document.getElementById('loginView').classList.add('hidden');
      document.getElementById('dashView').classList.remove('hidden');
      document.getElementById('cOnline').textContent = data.resumo.online_agora;
      document.getElementById('cIps').textContent = data.resumo.ips_unicos_24h;
      document.getElementById('cSessoes').textContent = data.resumo.total_sessoes;
      document.getElementById('cChaves').textContent = data.resumo.chaves_ativas;
      document.getElementById('cPagos').textContent = data.resumo.pagos_ativos || 0;
      document.getElementById('cEnquetes').textContent = data.resumo.total_enquetes || 0;

      const agora = data.agora;
      const lista = (data.sessoes || []).filter(function(s) {
        return !apenasOnline || (agora - Number(s.ultimo_sinal_em)) <= 120;
      });

      ultimasSessoes = lista;
      const tbody = document.getElementById('tabelaSessoes');
      if (!lista.length) {
        tbody.innerHTML = '<tr><td colspan="10" class="sub">Nenhuma conexão registrada ainda.</td></tr>';
      } else {
        tbody.innerHTML = lista.map(function(s, idx) {
          const num = idx + 1;
          const numBadge = '<span class="pill" style="background:#1e293b;color:#34d399;font-weight:900;border:1px solid rgba(52,211,153,0.3);min-width:32px;justify-content:center;">#' + num + '</span>';
          const online = (agora - Number(s.ultimo_sinal_em)) <= 120;
          const badge = online
            ? '<span class="pill pill-on">🟢 Ao vivo</span>'
            : '<span class="pill pill-off">⚪ Saiu</span>';
          const local = [s.cidade, s.regiao, s.pais].filter(Boolean).join(', ');
          const appNome = s.app === 'radiopro' ? '📻 RádioPro' : '📺 CinePro TV';
          const pago = s.chave_cliente !== 'VISITANTE' && Number(s.pagou) === 1;
          const badgePagou = pago
            ? '<span class="pill pill-on">✅ PAGO</span>'
            : '<span class="pill pill-no">❌ NÃO PAGOU</span>';
          const subNome = s.nome_cliente ? '<div class="sub">' + esc(s.nome_cliente) + '</div>' : '';
          const btnCadastrarRapido = '<button class="btn-main" style="padding:4px 9px;font-size:11.5px;white-space:nowrap;" onclick="preencherCadastroPeloNumero(' + num + ')" title="Puxar dados do IP #' + num + ' para o cadastro">+ Cadastrar #' + num + '</button>';
          return '<tr>'
            + '<td>' + numBadge + '</td>'
            + '<td>' + badge + '</td>'
            + '<td><div class="mono">' + esc(s.ip) + '</div><div class="sub">' + esc(local) + '</div></td>'
            + '<td><span class="pill pill-chave">' + esc(s.chave_cliente) + '</span>' + subNome + '</td>'
            + '<td>' + badgePagou + '</td>'
            + '<td><div><strong>' + appNome + '</strong></div><div class="sub">' + esc(s.item_atual) + '</div></td>'
            + '<td>' + esc(s.dispositivo) + '</td>'
            + '<td><div><strong>' + fmtDuracao(s.segundos_totais) + '</strong></div><div class="sub">' + fmtPrazo(agora, s.expira_em, s.chave_cliente) + '</div></td>'
            + '<td class="sub">' + fmtRelativo(agora, s.ultimo_sinal_em) + '</td>'
            + '<td>' + btnCadastrarRapido + '</td>'
            + '</tr>';
        }).join('');
      }

      const tbChaves = document.getElementById('tabelaChaves');
      const chaves = data.chaves || [];
      if (!chaves.length) {
        tbChaves.innerHTML = '<tr><td colspan="7" class="sub">Nenhuma chave criada ainda (o acesso público segue livre).</td></tr>';
      } else {
        tbChaves.innerHTML = chaves.map(function(c) {
          const ativa = Number(c.ativa) === 1;
          const pago = Number(c.pagou) === 1;
          const vencido = Number(c.expira_em || 0) > 0 && agora > Number(c.expira_em);
          const st = !ativa
            ? '<span class="pill pill-off">Bloqueada</span>'
            : (vencido ? '<span class="pill pill-no">Vencida</span>' : '<span class="pill pill-on">Ativa</span>');
          const seloPago = pago
            ? '<span class="pill pill-on">✅ PAGO</span>'
            : '<span class="pill pill-no">❌ NÃO PAGOU</span>';
          const cEsc = esc(c.chave);
          return '<tr>'
            + '<td class="mono"><strong>' + cEsc + '</strong></td>'
            + '<td><div><strong>' + esc(c.nome_cliente) + '</strong></div><div class="sub">' + esc(c.plano) + '</div></td>'
            + '<td>' + seloPago + '</td>'
            + '<td>' + Number(c.ips_online || 0) + ' / ' + Number(c.max_ips || 2) + ' IPs</td>'
            + '<td><div><strong>' + fmtDuracao(c.segundos_acumulados) + '</strong></div><div class="sub">' + fmtPrazo(agora, c.expira_em, c.chave) + '</div></td>'
            + '<td>' + st + '</td>'
            + '<td class="row">'
            + '<button class="btn-sec" onclick="copiarLink(\\'' + cEsc + '\\', \\'tv\\')">📺 Link TV</button>'
            + '<button class="btn-sec" onclick="copiarLink(\\'' + cEsc + '\\', \\'radio\\')">📻 Link Rádio</button>'
            + '<button class="btn-sec" onclick="acaoChave(\\'alternar_pagamento\\', \\'' + cEsc + '\\')">💳 Pago/Não</button>'
            + '<button class="btn-sec" onclick="acaoChave(\\'renovar_7d\\', \\'' + cEsc + '\\')">+7d</button>'
            + '<button class="btn-sec" onclick="acaoChave(\\'renovar_15d\\', \\'' + cEsc + '\\')">+15d</button>'
            + '<button class="btn-sec" onclick="acaoChave(\\'renovar_30d\\', \\'' + cEsc + '\\')">+30d</button>'
            + '<button class="btn-sec" onclick="acaoChave(\\'alternar\\', \\'' + cEsc + '\\')">' + (ativa ? 'Bloquear' : 'Ativar') + '</button>'
            + '<button class="btn-danger" onclick="acaoChave(\\'excluir\\', \\'' + cEsc + '\\')">Excluir</button>'
            + '</td></tr>';
        }).join('');
      }

      const tbEnquetes = document.getElementById('tabelaEnquetes');
      const enquetes = data.enquetes || [];
      if (!enquetes.length) {
        tbEnquetes.innerHTML = '<tr><td colspan="6" class="sub">Nenhuma resposta de enquete registrada ainda.</td></tr>';
      } else {
        tbEnquetes.innerHTML = enquetes.map(function(e) {
          const estrelas = '⭐'.repeat(Math.max(1, Math.min(5, Number(e.nota || 5))));
          const dataHora = new Date(Number(e.respondido_em) * 1000).toLocaleString('pt-BR');
          const local = [e.cidade, 'BR'].filter(Boolean).join(', ');
          const appNome = e.app === 'radiopro' ? '📻 RádioPro' : '📺 CinePro TV';
          return '<tr>'
            + '<td class="sub">' + esc(dataHora) + '</td>'
            + '<td><div class="mono">' + esc(e.ip) + '</div><div class="sub">' + esc(local) + '</div></td>'
            + '<td><span class="pill pill-chave">' + esc(e.chave_cliente) + '</span></td>'
            + '<td><strong>' + appNome + '</strong></td>'
            + '<td><div><strong>' + esc(e.resposta) + '</strong></div>' + (e.comentario ? '<div class="sub">' + esc(e.comentario) + '</div>' : '') + '</td>'
            + '<td><span title="' + e.nota + '/5">' + estrelas + '</span></td>'
            + '</tr>';
        }).join('');
      }

      const boxMsg = document.getElementById('statusMsgAtiva');
      if (boxMsg) {
        if (data.mensagem_ativa && data.mensagem_ativa.texto) {
          boxMsg.innerHTML = '<span style="color:#34d399;font-weight:700;">🟢 Mensagem ativa na tela agora:</span> "' + esc(data.mensagem_ativa.texto) + '"';
        } else {
          boxMsg.innerHTML = '<span style="color:#94a3b8;">⚪ Nenhuma mensagem ativa nas telas no momento.</span>';
        }
      }

      document.getElementById('statusAtualizacao').textContent = 'Última leitura: ' + new Date().toLocaleTimeString('pt-BR');
      return true;
    }

    function copiarLink(chave, tipo) {
      const base = tipo === 'radio'
        ? 'https://jonasskynet-eng.github.io/central-radios-pro/'
        : 'https://jonasskynet-eng.github.io/cine-pro-tv-2026/';
      const url = base + '?chave=' + encodeURIComponent(chave);
      navigator.clipboard.writeText(url).then(function() {
        alert('Link copiado para enviar ao cliente:\\n' + url);
      });
    }

    async function acaoChave(acao, chave) {
      await fetch('/api/chaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Senha': senhaAtual },
        body: JSON.stringify({ acao: acao, chave: chave })
      });
      carregarPainel();
    }

    document.getElementById('btnEntrar').onclick = async function() {
      senhaAtual = document.getElementById('senhaInput').value.trim();
      document.getElementById('loginErro').textContent = '';
      const ok = await carregarPainel();
      if (ok) {
        sessionStorage.setItem('jonas_admin_senha', senhaAtual);
        if (!timerAuto) timerAuto = setInterval(carregarPainel, 15000);
      }
    };
    document.getElementById('btnAtualizar').onclick = carregarPainel;
    document.getElementById('btnFiltroOnline').onclick = function() {
      apenasOnline = !apenasOnline;
      this.textContent = apenasOnline ? 'Mostrar: Só Ao Vivo' : 'Mostrar: Todos';
      carregarPainel();
    };
    document.getElementById('btnLimpar').onclick = async function() {
      await fetch('/api/chaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Senha': senhaAtual },
        body: JSON.stringify({ acao: 'limpar_antigas' })
      });
      carregarPainel();
    };
    document.getElementById('btnCriarChave').onclick = async function() {
      const chave = document.getElementById('novaChave').value.trim();
      const nome_cliente = document.getElementById('novoNome').value.trim();
      const plano = document.getElementById('novoPlano').value.trim();
      const pagou = document.getElementById('novoPagou').value;
      const prazo_horas = document.getElementById('novoPrazo').value;
      const max_ips = document.getElementById('novoMaxIps').value;
      if (!chave) { alert('Digite um código para a chave.'); return; }
      await fetch('/api/chaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Senha': senhaAtual },
        body: JSON.stringify({
          acao: 'salvar',
          chave: chave,
          nome_cliente: nome_cliente || 'Cliente',
          plano: plano,
          pagou: Number(pagou),
          prazo_horas: Number(prazo_horas),
          max_ips: max_ips
        })
      });
      document.getElementById('novaChave').value = '';
      document.getElementById('novoNome').value = '';
      const numLinha = document.getElementById('numLinhaRapida');
      if (numLinha) numLinha.value = '';
      carregarPainel();
    };
    document.getElementById('btnEnviarMsgAdmin').onclick = async function() {
      const texto = document.getElementById('inputMsgAdmin').value.trim();
      if (!texto) { alert('Digite uma mensagem para transmitir.'); return; }
      const resp = await fetch('/api/mensagem_admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Senha': senhaAtual },
        body: JSON.stringify({ texto: texto })
      });
      const data = await resp.json();
      if (data.ok) {
        alert(data.mensagem || 'Mensagem transmitida!');
        document.getElementById('inputMsgAdmin').value = '';
        carregarPainel();
      } else {
        alert('Erro: ' + (data.erro || 'Falha ao enviar'));
      }
    };
    document.getElementById('btnDesativarMsgAdmin').onclick = async function() {
      const resp = await fetch('/api/mensagem_admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Senha': senhaAtual },
        body: JSON.stringify({ acao: 'desativar' })
      });
      const data = await resp.json();
      if (data.ok) {
        alert(data.mensagem || 'Mensagem desativada!');
        carregarPainel();
      }
    };
    document.getElementById('btnSair').onclick = function() {
      sessionStorage.removeItem('jonas_admin_senha');
      location.reload();
    };

    let auditoriaAbaCarregada = false;

    function alternarAbaPainel(aba) {
      const ehClientes = aba === 'clientes';
      const ehConexao = aba === 'conexao';
      const ehEventos = aba === 'eventos';
      const ehAuditoria = aba === 'auditoria';
      document.getElementById('abaClientesView').classList.toggle('hidden', !ehClientes);
      document.getElementById('abaConexaoView').classList.toggle('hidden', !ehConexao);
      document.getElementById('abaEventosView').classList.toggle('hidden', !ehEventos);
      document.getElementById('abaAuditoriaView').classList.toggle('hidden', !ehAuditoria);
      document.getElementById('btnTabClientes').classList.toggle('active', ehClientes);
      document.getElementById('btnTabConexao').classList.toggle('active', ehConexao);
      document.getElementById('btnTabEventos').classList.toggle('active', ehEventos);
      document.getElementById('btnTabAuditoria').classList.toggle('active', ehAuditoria);
      if (ehConexao) {
        const ifr = document.getElementById('iframeAuditorNuvem');
        if (ifr && !ifr.getAttribute('src')) {
          ifr.setAttribute('src', ifr.getAttribute('data-src'));
        }
        if (!auditoriaAbaCarregada) {
          auditoriaAbaCarregada = true;
          executarAuditoriaNaAba();
        }
      }
      if (ehEventos) carregarEventosAdmin();
      if (ehAuditoria) carregarDevicesEAudit();
    }

    async function carregarEventosAdmin() {
      const tb = document.getElementById('tabelaEventosAdmin');
      if (!tb) return;
      try {
        const r = await fetch('/api/admin/events', { headers: { 'Authorization': 'Bearer ' + senhaAtual } });
        const d = await r.json();
        const lista = d.items || [];
        if (!lista.length) {
          tb.innerHTML = '<tr><td colspan="5" class="sub">Nenhum evento cadastrado ainda.</td></tr>';
          return;
        }
        tb.innerHTML = lista.map(function(ev) {
          const st = Number(ev.is_active) === 1
            ? '<span class="pill pill-on">🟢 NO AR</span>'
            : '<span class="pill pill-off">⚪ Desligado</span>';
          const uidEsc = esc(ev.uid);
          return '<tr>'
            + '<td>' + st + '</td>'
            + '<td><strong>' + esc(ev.title) + '</strong><div class="sub">' + esc(ev.sport_category) + ' • ' + uidEsc + '</div></td>'
            + '<td class="mono" style="max-width:220px;overflow:hidden;text-overflow:ellipsis;">' + esc(ev.stream_url) + '</td>'
            + '<td class="mono" style="max-width:200px;overflow:hidden;text-overflow:ellipsis;">' + esc(ev.backup_url || '-') + '</td>'
            + '<td class="row">'
            + '<button type="button" class="btn-main" onclick="toggleEventoAdmin(\'' + uidEsc + '\',' + (Number(ev.is_active) === 1 ? 0 : 1) + ')">' + (Number(ev.is_active) === 1 ? 'Desligar' : 'Ligar Agora') + '</button>'
            + '<button type="button" class="btn-sec" onclick="editarReservaEvento(\'' + uidEsc + '\')">Editar Reserva</button>'
            + '</td></tr>';
        }).join('');
      } catch (e) {
        tb.innerHTML = '<tr><td colspan="5" class="sub">Erro ao carregar eventos.</td></tr>';
      }
    }

    async function criarEventoAdmin() {
      const title = document.getElementById('evTitulo').value.trim();
      const sport_category = document.getElementById('evCat').value.trim() || 'Esportes';
      const stream_url = document.getElementById('evUrl').value.trim();
      const backup_url = document.getElementById('evBackup').value.trim();
      if (!title || !stream_url) { alert('Informe título e URL principal.'); return; }
      await fetch('/api/admin/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + senhaAtual },
        body: JSON.stringify({ title: title, sport_category: sport_category, stream_url: stream_url, backup_url: backup_url, is_active: 1 })
      });
      document.getElementById('evTitulo').value = '';
      document.getElementById('evUrl').value = '';
      document.getElementById('evBackup').value = '';
      carregarEventosAdmin();
    }

    async function toggleEventoAdmin(uid, novoEstado) {
      await fetch('/api/admin/events', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + senhaAtual },
        body: JSON.stringify({ uid: uid, is_active: novoEstado })
      });
      carregarEventosAdmin();
    }

    async function editarReservaEvento(uid) {
      const nova = prompt('Nova URL reserva para ' + uid + ':');
      if (nova === null) return;
      await fetch('/api/admin/events', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + senhaAtual },
        body: JSON.stringify({ uid: uid, backup_url: nova.trim() })
      });
      carregarEventosAdmin();
    }

    async function carregarDevicesEAudit() {
      const tbDev = document.getElementById('tabelaDevicesAdmin');
      const tbAud = document.getElementById('tabelaAuditAdmin');
      try {
        const rDev = await fetch('/api/admin/devices', { headers: { 'Authorization': 'Bearer ' + senhaAtual } });
        const dDev = await rDev.json();
        const devs = dDev.items || [];
        tbDev.innerHTML = devs.length ? devs.map(function(x) {
          const dt = new Date(Number(x.last_seen_at || 0) * 1000).toLocaleString('pt-BR');
          return '<tr><td class="mono">' + esc(x.device_id) + '</td><td>' + esc(x.platform) + '</td><td class="mono">' + esc(x.last_channel_uid || '-') + '</td><td class="sub">' + esc(dt) + '</td></tr>';
        }).join('') : '<tr><td colspan="4" class="sub">Nenhum dispositivo rastreado ainda.</td></tr>';
      } catch (_) {}
      try {
        const trace = (document.getElementById('filtroTraceId').value || '').trim();
        const st = document.getElementById('filtroAuditStatus').value || '';
        const q = '?trace_id=' + encodeURIComponent(trace) + '&status=' + encodeURIComponent(st);
        const rAud = await fetch('/api/admin/audit' + q, { headers: { 'Authorization': 'Bearer ' + senhaAtual } });
        const dAud = await rAud.json();
        const logs = dAud.items || [];
        tbAud.innerHTML = logs.length ? logs.map(function(l) {
          const dt = new Date(Number(l.created_at || 0) * 1000).toLocaleString('pt-BR');
          const pill = l.status === 'error' ? '<span class="pill pill-no">error</span>' : '<span class="pill pill-on">ok</span>';
          return '<tr><td class="sub">' + esc(dt) + '</td><td class="mono">' + esc(l.trace_id) + '</td><td>' + esc(l.actor) + '</td><td>' + esc(l.action) + '</td><td class="mono">' + esc(l.entity_type + ':' + l.entity_id) + '</td><td>' + pill + '</td></tr>';
        }).join('') : '<tr><td colspan="6" class="sub">Nenhum log encontrado.</td></tr>';
      } catch (_) {}
    }

    async function executarAuditoriaNaAba() {
      const elPing = document.getElementById('audPingMs');
      const elMongo = document.getElementById('audMongoMs');
      const elStreams = document.getElementById('audStreams');
      const elStatus = document.getElementById('audStatusGeral');
      const elBox = document.getElementById('audAgentesBox');
      if (elStatus) elStatus.textContent = 'Testando...';
      try {
        const t0 = performance.now();
        await fetch('https://agente-whatsapp-jonas.onrender.com/api/auditor/ping?t=' + Date.now(), { cache: 'no-store' });
        const pingMs = Math.round(performance.now() - t0);
        if (elPing) elPing.textContent = pingMs + ' ms';

        const r = await fetch('https://agente-whatsapp-jonas.onrender.com/api/auditor/executar', { method: 'POST' });
        const d = await r.json();
        const rede = d.rede || {};
        const ag = d.agentes || {};
        if (elMongo) elMongo.textContent = (rede.mongo_ms || 0) + ' ms';
        if (elStreams) elStreams.textContent = (rede.streams_online || 0) + '/' + (rede.streams_testados || 0);
        if (elStatus) elStatus.textContent = d.status_processo || 'ONLINE';
        const resumoAg = ['Camila', 'Lucas', 'Marcos'].map(function(nomeAg) {
          const okAg = ag[nomeAg] && ag[nomeAg].aprovada;
          return (okAg ? '✅ ' : '⚠️ ') + nomeAg;
        }).join(' • ');
        if (elBox) elBox.textContent = 'Saúde dos agentes: ' + resumoAg + ' | VIP extras: ' + (rede.qtd_vip || 0);
      } catch (e) {
        if (elStatus) elStatus.textContent = 'Erro de rede';
        if (elBox) elBox.textContent = 'Não foi possível consultar o servidor do Auditor agora.';
      }
    }

    if (senhaAtual) {
      carregarPainel().then(function(ok) {
        if (ok) timerAuto = setInterval(carregarPainel, 15000);
      });
    }
  </script>
</body>
</html>`;
}

// ============================================================================
// ROTAS PÚBLICAS MULTIPLATAFORMA (TV-FIRST + EPG + PLAYLIST + REMOTE + TRACK)
// ============================================================================

async function tratarHomeApi(request, env) {
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  return comEdgeCache(request, 45, async () => {
    const [resEv, resCats, resCh] = await Promise.all([
      env.DB.prepare(
        "SELECT id, uid, title, sport_category, stream_url, backup_url, poster_url, starts_at FROM live_events WHERE is_active = 1 ORDER BY starts_at ASC, id DESC LIMIT 12"
      ).all(),
      env.DB.prepare(
        "SELECT category, COUNT(*) AS total FROM channels WHERE is_active = 1 GROUP BY category ORDER BY total DESC, category ASC"
      ).all(),
      env.DB.prepare(
        "SELECT id, uid, name, category, type, stream_url, backup_url, logo_url, epg_id, tv_safe FROM channels WHERE is_active = 1 AND tv_safe = 1 ORDER BY sort_order ASC, id ASC LIMIT 12"
      ).all(),
    ]);
    return respostaJson(
      {
        ok: true,
        events: resEv.results || [],
        categories: resCats.results || [],
        channels: resCh.results || [],
      },
      200,
      request,
      env,
      false
    );
  });
}

async function tratarChannelsApi(request, env, reqUrl) {
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  const uidFiltro = (reqUrl.searchParams.get("uid") || "").trim();
  if (uidFiltro) {
    const row = await env.DB.prepare(
      "SELECT id, uid, name, category, type, stream_url, backup_url, logo_url, epg_id, tv_safe, sort_order FROM channels WHERE uid = ? AND is_active = 1 LIMIT 1"
    )
      .bind(uidFiltro)
      .first();
    return respostaJson({ ok: true, page: 1, limit: 1, total: row ? 1 : 0, has_more: false, items: row ? [row] : [] }, 200, request, env);
  }
  const category = (reqUrl.searchParams.get("category") || "").trim();
  const q = (reqUrl.searchParams.get("q") || "").trim();
  const tvOnly = reqUrl.searchParams.get("tv_only") === "1";
  const page = Math.max(1, parseInt(reqUrl.searchParams.get("page") || "1", 10) || 1);
  const limit = Math.max(1, Math.min(50, parseInt(reqUrl.searchParams.get("limit") || "24", 10) || 24));
  const offset = (page - 1) * limit;

  const where = ["is_active = 1"];
  const params = [];
  if (tvOnly) {
    where.push("tv_safe = 1");
  }
  if (category && category.toLowerCase() !== "all" && category.toLowerCase() !== "todos") {
    where.push("category = ?");
    params.push(category);
  }
  if (q) {
    where.push("name LIKE ?");
    params.push(`%${q}%`);
  }
  const whereSql = where.join(" AND ");

  const countRow = await env.DB.prepare(`SELECT COUNT(*) AS total FROM channels WHERE ${whereSql}`)
    .bind(...params)
    .first();
  const total = Number(countRow?.total || 0);

  const res = await env.DB.prepare(
    `SELECT id, uid, name, category, type, stream_url, backup_url, logo_url, epg_id, tv_safe, sort_order
     FROM channels WHERE ${whereSql}
     ORDER BY sort_order ASC, id ASC
     LIMIT ? OFFSET ?`
  )
    .bind(...params, limit, offset)
    .all();

  const items = res.results || [];
  return respostaJson(
    {
      ok: true,
      page,
      limit,
      total,
      has_more: offset + items.length < total,
      items,
    },
    200,
    request,
    env
  );
}

async function tratarVodApi(request, env, reqUrl) {
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  const category = (reqUrl.searchParams.get("category") || "").trim();
  const q = (reqUrl.searchParams.get("q") || "").trim();
  const page = Math.max(1, parseInt(reqUrl.searchParams.get("page") || "1", 10) || 1);
  const limit = Math.max(1, Math.min(50, parseInt(reqUrl.searchParams.get("limit") || "24", 10) || 24));
  const offset = (page - 1) * limit;

  const where = ["is_active = 1"];
  const params = [];
  if (category && category.toLowerCase() !== "all") {
    where.push("category = ?");
    params.push(category);
  }
  if (q) {
    where.push("title LIKE ?");
    params.push(`%${q}%`);
  }
  const whereSql = where.join(" AND ");
  const countRow = await env.DB.prepare(`SELECT COUNT(*) AS total FROM vod_youtube WHERE ${whereSql}`)
    .bind(...params)
    .first();
  const total = Number(countRow?.total || 0);

  const res = await env.DB.prepare(
    `SELECT id, source_id, video_id, title, category, thumbnail_url, direct_stream_url, published_at
     FROM vod_youtube WHERE ${whereSql}
     ORDER BY published_at DESC, id DESC
     LIMIT ? OFFSET ?`
  )
    .bind(...params, limit, offset)
    .all();

  const items = res.results || [];
  return respostaJson(
    {
      ok: true,
      page,
      limit,
      total,
      has_more: offset + items.length < total,
      items,
    },
    200,
    request,
    env
  );
}

async function tratarEventsLiveApi(request, env) {
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  const res = await env.DB.prepare(
    "SELECT id, uid, title, sport_category, stream_url, backup_url, poster_url, starts_at FROM live_events WHERE is_active = 1 ORDER BY starts_at ASC, id DESC LIMIT 30"
  ).all();
  return respostaJson({ ok: true, items: res.results || [] }, 200, request, env);
}

async function tratarEpgApi(request, env, reqUrl) {
  const idsRaw = (reqUrl.searchParams.get("ids") || "").trim();
  const ids = idsRaw ? idsRaw.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 30) : [];
  const basePages = (env && env.GITHUB_PAGES_BASE) ? env.GITHUB_PAGES_BASE : "https://jonasskynet-eng.github.io/cine-pro-tv-2026";
  let epgData = {};
  try {
    const r = await fetch(`${basePages}/epg_br.json`, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (r.ok) {
      epgData = await r.json();
    }
  } catch (_) {}

  const items = {};
  for (const id of ids) {
    const entrada = epgData[id] || epgData[id.toLowerCase()] || null;
    items[id] = entrada
      ? {
          now: entrada.atual || entrada.now || "Programação Ao Vivo",
          next: entrada.proximo || entrada.next || "A seguir: Programação Normal",
        }
      : { now: "Transmissão Ao Vivo", next: "A seguir: Grade Contínua" };
  }
  return respostaJson({ ok: true, items }, 200, request, env);
}

async function tratarPlaylistM3u8(request, env) {
  if (!env || !env.DB) return respostaCors("#EXTM3U\n", 200, { "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8" }, request, env, true);
  return comEdgeCache(request, 60, async () => {
    const [resEv, resCh] = await Promise.all([
      env.DB.prepare(
        "SELECT uid, title, sport_category, stream_url, poster_url FROM live_events WHERE is_active = 1 ORDER BY starts_at ASC, id DESC LIMIT 30"
      ).all(),
      env.DB.prepare(
        "SELECT uid, name, category, stream_url, logo_url, epg_id FROM channels WHERE is_active = 1 ORDER BY sort_order ASC, id ASC LIMIT 500"
      ).all(),
    ]);
    const linhas = ["#EXTM3U"];
    for (const ev of (resEv.results || [])) {
      linhas.push(`#EXTINF:-1 tvg-id="${ev.uid}" tvg-logo="${ev.poster_url || ""}" group-title="AO VIVO • ${ev.sport_category || "EVENTOS"}",⚡ ${ev.title}`);
      linhas.push(ev.stream_url);
    }
    for (const ch of (resCh.results || [])) {
      linhas.push(`#EXTINF:-1 tvg-id="${ch.epg_id || ch.uid}" tvg-logo="${ch.logo_url || ""}" group-title="${ch.category || "Geral"}",${ch.name}`);
      linhas.push(ch.stream_url);
    }
    return respostaCors(
      linhas.join("\n") + "\n",
      200,
      { "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8" },
      request,
      env,
      true
    );
  });
}

async function tratarMsxMenuJson(request, env) {
  if (!env || !env.DB) return respostaJson({ name: "CinePro TV", menu: [] }, 200, request, env, true);
  return comEdgeCache(request, 60, async () => {
    const [resEv, resCh] = await Promise.all([
      env.DB.prepare(
        "SELECT uid, title, sport_category, stream_url, poster_url FROM live_events WHERE is_active = 1 ORDER BY starts_at ASC, id DESC LIMIT 20"
      ).all(),
      env.DB.prepare(
        "SELECT uid, name, category, stream_url, logo_url FROM channels WHERE is_active = 1 ORDER BY sort_order ASC, id ASC LIMIT 120"
      ).all(),
    ]);
    const itens = [];
    for (const ev of (resEv.results || [])) {
      itens.push({
        title: `⚡ ${ev.title}`,
        label: ev.sport_category || "Ao Vivo",
        image: ev.poster_url || "",
        action: `video:${ev.stream_url}`,
      });
    }
    for (const ch of (resCh.results || [])) {
      itens.push({
        title: ch.name,
        label: ch.category || "TV",
        image: ch.logo_url || "",
        action: `video:${ch.stream_url}`,
      });
    }
    return respostaJson(
      {
        name: "CinePro TV 2026",
        version: "2.0.0",
        parameter: "menu:request:interaction:init",
        pages: [{ headline: "Ao Vivo & Canais", items: itens }],
      },
      200,
      request,
      env,
      true
    );
  });
}

async function tratarRemoteCmd(request, env) {
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  let body = {};
  try { body = await request.json(); } catch { return respostaJson({ ok: false, erro: "JSON inválido" }, 400, request, env); }
  const room = String(body.room || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
  const action = String(body.action || "").trim().slice(0, 40);
  const value = String(body.value ?? "").trim().slice(0, 500);
  if (!room || !action) {
    return respostaJson({ ok: false, erro: "room e action obrigatórios" }, 400, request, env);
  }
  const agora = Math.floor(Date.now() / 1000);
  await env.DB.prepare("DELETE FROM remote_queue WHERE created_at < ?").bind(agora - 120).run();
  const info = await env.DB.prepare(
    "INSERT INTO remote_queue (room, action, value, created_at) VALUES (?, ?, ?, ?)"
  )
    .bind(room, action, value, agora)
    .run();
  return respostaJson({ ok: true, id: info?.meta?.last_row_id || 0, room, action }, 200, request, env);
}

async function tratarRemotePoll(request, env, reqUrl) {
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  const room = String(reqUrl.searchParams.get("room") || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
  const since = Math.max(0, parseInt(reqUrl.searchParams.get("since") || "0", 10) || 0);
  if (!room) {
    return respostaJson({ ok: false, erro: "room obrigatório" }, 400, request, env);
  }
  const agora = Math.floor(Date.now() / 1000);
  await env.DB.prepare("DELETE FROM remote_queue WHERE created_at < ?").bind(agora - 120).run();
  const res = await env.DB.prepare(
    "SELECT id, action, value, created_at FROM remote_queue WHERE room = ? AND id > ? ORDER BY id ASC LIMIT 20"
  )
    .bind(room, since)
    .all();
  const cmds = res.results || [];
  const nextSince = cmds.length ? cmds[cmds.length - 1].id : since;
  return respostaJson({ ok: true, room, since: nextSince, commands: cmds }, 200, request, env);
}

async function tratarTrackPing(request, env) {
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  let body = {};
  try { body = await request.json(); } catch { body = {}; }
  const deviceId = String(body.device_id || "").trim().slice(0, 80);
  if (!deviceId) {
    return respostaJson({ ok: false, erro: "device_id obrigatório" }, 400, request, env);
  }
  const platform = String(body.platform || "tv_es5").trim().slice(0, 24);
  const lastChannelUid = String(body.last_channel_uid || "").trim().slice(0, 80);
  const agora = Math.floor(Date.now() / 1000);
  await env.DB.prepare(
    `INSERT INTO device_sessions (device_id, platform, last_channel_uid, last_seen_at)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(device_id) DO UPDATE SET
       platform = excluded.platform,
       last_channel_uid = CASE WHEN excluded.last_channel_uid <> '' THEN excluded.last_channel_uid ELSE device_sessions.last_channel_uid END,
       last_seen_at = excluded.last_seen_at`
  )
    .bind(deviceId, platform, lastChannelUid, agora)
    .run();
  return respostaJson({ ok: true, device_id: deviceId, last_seen_at: agora }, 200, request, env);
}

// ============================================================================
// ROTAS PROTEGIDAS (AUTHORIZATION: BEARER <ADMIN_TOKEN>) + CRON TRIGGERS
// ============================================================================

async function tratarAdminEvents(request, env) {
  if (!validarAdminBearer(request, env)) {
    return respostaJson({ ok: false, erro: "Token administrativo ausente ou inválido." }, 401, request, env);
  }
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);

  if (request.method === "GET") {
    const res = await env.DB.prepare("SELECT * FROM live_events ORDER BY is_active DESC, updated_at DESC LIMIT 100").all();
    return respostaJson({ ok: true, items: res.results || [] }, 200, request, env);
  }

  let body = {};
  try { body = await request.json(); } catch { return respostaJson({ ok: false, erro: "JSON inválido" }, 400, request, env); }
  const agora = Math.floor(Date.now() / 1000);
  const traceId = gerarTraceId();

  if (request.method === "POST") {
    const uid = String(body.uid || ("ev_" + agora.toString(36))).trim().slice(0, 64);
    const title = String(body.title || "").trim().slice(0, 160);
    const streamUrl = String(body.stream_url || "").trim();
    if (!title || !streamUrl) {
      return respostaJson({ ok: false, erro: "title e stream_url obrigatórios" }, 400, request, env);
    }
    const sportCategory = String(body.sport_category || "Esportes").trim().slice(0, 60);
    const backupUrl = String(body.backup_url || "").trim();
    const posterUrl = String(body.poster_url || "").trim();
    const startsAt = String(body.starts_at || new Date().toISOString()).trim().slice(0, 40);
    const isActive = Number(body.is_active) === 1 ? 1 : 0;

    await env.DB.prepare(
      `INSERT INTO live_events (uid, title, sport_category, stream_url, backup_url, poster_url, starts_at, is_active, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(uid) DO UPDATE SET
         title = excluded.title, sport_category = excluded.sport_category,
         stream_url = excluded.stream_url, backup_url = excluded.backup_url,
         poster_url = excluded.poster_url, starts_at = excluded.starts_at,
         is_active = excluded.is_active, updated_at = excluded.updated_at`
    )
      .bind(uid, title, sportCategory, streamUrl, backupUrl, posterUrl, startsAt, isActive, agora)
      .run();

    await registrarAuditoria(env, { traceId, actor: "admin", action: "event_upsert", entityType: "live_events", entityId: uid, status: "ok", details: { is_active: isActive, title } });
    return respostaJson({ ok: true, uid, trace_id: traceId }, 200, request, env);
  }

  if (request.method === "PATCH") {
    const uid = String(body.uid || "").trim();
    if (!uid) return respostaJson({ ok: false, erro: "uid obrigatório" }, 400, request, env);
    const sets = ["updated_at = ?"];
    const binds = [agora];
    for (const campo of ["title", "sport_category", "stream_url", "backup_url", "poster_url", "starts_at"]) {
      if (body[campo] !== undefined) {
        sets.push(`${campo} = ?`);
        binds.push(String(body[campo]).trim());
      }
    }
    if (body.is_active !== undefined) {
      sets.push("is_active = ?");
      binds.push(Number(body.is_active) === 1 ? 1 : 0);
    }
    binds.push(uid);
    await env.DB.prepare(`UPDATE live_events SET ${sets.join(", ")} WHERE uid = ?`).bind(...binds).run();
    await registrarAuditoria(env, { traceId, actor: "admin", action: "event_patch", entityType: "live_events", entityId: uid, status: "ok", details: body });
    return respostaJson({ ok: true, uid, trace_id: traceId }, 200, request, env);
  }

  return respostaJson({ ok: false, erro: "Método não suportado" }, 405, request, env);
}

async function tratarAdminChannels(request, env, reqUrl) {
  if (!validarAdminBearer(request, env)) {
    return respostaJson({ ok: false, erro: "Token administrativo ausente ou inválido." }, 401, request, env);
  }
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);

  if (request.method === "GET") {
    const limit = Math.max(1, Math.min(200, parseInt(reqUrl.searchParams.get("limit") || "100", 10) || 100));
    const res = await env.DB.prepare("SELECT * FROM channels ORDER BY sort_order ASC, id ASC LIMIT ?").bind(limit).all();
    return respostaJson({ ok: true, items: res.results || [] }, 200, request, env);
  }

  let body = {};
  try { body = await request.json(); } catch { return respostaJson({ ok: false, erro: "JSON inválido" }, 400, request, env); }
  const agora = Math.floor(Date.now() / 1000);
  const traceId = gerarTraceId();

  if (request.method === "POST") {
    const uid = String(body.uid || ("ch_" + agora.toString(36))).trim().slice(0, 64);
    const name = String(body.name || "").trim().slice(0, 120);
    const streamUrl = String(body.stream_url || "").trim();
    if (!name || !streamUrl) return respostaJson({ ok: false, erro: "name e stream_url obrigatórios" }, 400, request, env);
    const category = String(body.category || "Geral").trim().slice(0, 60);
    const type = body.type === "radio" ? "radio" : "tv";
    const backupUrl = String(body.backup_url || "").trim();
    const logoUrl = String(body.logo_url || "").trim();
    const epgId = String(body.epg_id || "").trim();
    const tvSafe = body.tv_safe === 0 ? 0 : 1;
    const isActive = body.is_active === 0 ? 0 : 1;
    const sortOrder = parseInt(body.sort_order ?? 1000, 10) || 1000;

    await env.DB.prepare(
      `INSERT INTO channels (uid, name, category, type, stream_url, backup_url, logo_url, epg_id, tv_safe, is_active, fail_count, sort_order, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
       ON CONFLICT(uid) DO UPDATE SET
         name = excluded.name, category = excluded.category, type = excluded.type,
         stream_url = excluded.stream_url, backup_url = excluded.backup_url, logo_url = excluded.logo_url,
         epg_id = excluded.epg_id, tv_safe = excluded.tv_safe, is_active = excluded.is_active,
         sort_order = excluded.sort_order, updated_at = excluded.updated_at`
    )
      .bind(uid, name, category, type, streamUrl, backupUrl, logoUrl, epgId, tvSafe, isActive, sortOrder, agora)
      .run();

    await registrarAuditoria(env, { traceId, actor: "admin", action: "channel_upsert", entityType: "channels", entityId: uid, status: "ok", details: { name, category } });
    return respostaJson({ ok: true, uid, trace_id: traceId }, 200, request, env);
  }

  if (request.method === "PATCH") {
    const uid = String(body.uid || "").trim();
    if (!uid) return respostaJson({ ok: false, erro: "uid obrigatório" }, 400, request, env);
    const sets = ["updated_at = ?"];
    const binds = [agora];
    for (const campo of ["name", "category", "type", "stream_url", "backup_url", "logo_url", "epg_id"]) {
      if (body[campo] !== undefined) {
        sets.push(`${campo} = ?`);
        binds.push(String(body[campo]).trim());
      }
    }
    for (const numCampo of ["tv_safe", "is_active", "fail_count", "sort_order"]) {
      if (body[numCampo] !== undefined) {
        sets.push(`${numCampo} = ?`);
        binds.push(parseInt(body[numCampo], 10) || 0);
      }
    }
    binds.push(uid);
    await env.DB.prepare(`UPDATE channels SET ${sets.join(", ")} WHERE uid = ?`).bind(...binds).run();
    await registrarAuditoria(env, { traceId, actor: "admin", action: "channel_patch", entityType: "channels", entityId: uid, status: "ok", details: body });
    return respostaJson({ ok: true, uid, trace_id: traceId }, 200, request, env);
  }

  return respostaJson({ ok: false, erro: "Método não suportado" }, 405, request, env);
}

async function tratarAdminYoutubeSources(request, env) {
  if (!validarAdminBearer(request, env)) {
    return respostaJson({ ok: false, erro: "Token administrativo ausente ou inválido." }, 401, request, env);
  }
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);

  if (request.method === "GET") {
    const res = await env.DB.prepare("SELECT * FROM youtube_sources ORDER BY id DESC LIMIT 100").all();
    return respostaJson({ ok: true, items: res.results || [] }, 200, request, env);
  }
  let body = {};
  try { body = await request.json(); } catch { return respostaJson({ ok: false, erro: "JSON inválido" }, 400, request, env); }
  const externalId = String(body.external_id || "").trim().slice(0, 80);
  const title = String(body.title || "").trim().slice(0, 120);
  if (!externalId || !title) {
    return respostaJson({ ok: false, erro: "external_id e title obrigatórios" }, 400, request, env);
  }
  const sourceType = body.source_type === "playlist" ? "playlist" : "channel";
  const category = String(body.category || "Vídeos").trim().slice(0, 60);
  const isActive = body.is_active === 0 ? 0 : 1;
  const traceId = gerarTraceId();

  await env.DB.prepare(
    `INSERT INTO youtube_sources (source_type, external_id, title, category, is_active)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(external_id) DO UPDATE SET
       source_type = excluded.source_type, title = excluded.title,
       category = excluded.category, is_active = excluded.is_active`
  )
    .bind(sourceType, externalId, title, category, isActive)
    .run();
  await registrarAuditoria(env, { traceId, actor: "admin", action: "youtube_source_upsert", entityType: "youtube_sources", entityId: externalId, status: "ok", details: { title, sourceType } });
  return respostaJson({ ok: true, external_id: externalId, trace_id: traceId }, 200, request, env);
}

async function tratarAdminAudit(request, env, reqUrl) {
  if (!validarAdminBearer(request, env)) {
    return respostaJson({ ok: false, erro: "Token administrativo ausente ou inválido." }, 401, request, env);
  }
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  const traceId = (reqUrl.searchParams.get("trace_id") || "").trim();
  const status = (reqUrl.searchParams.get("status") || "").trim();
  const actor = (reqUrl.searchParams.get("actor") || "").trim();
  const limit = Math.max(1, Math.min(200, parseInt(reqUrl.searchParams.get("limit") || "50", 10) || 50));

  const where = ["1=1"];
  const params = [];
  if (traceId) { where.push("trace_id = ?"); params.push(traceId); }
  if (status) { where.push("status = ?"); params.push(status); }
  if (actor) { where.push("actor = ?"); params.push(actor); }

  const res = await env.DB.prepare(
    `SELECT * FROM audit_logs WHERE ${where.join(" AND ")} ORDER BY created_at DESC, id DESC LIMIT ?`
  )
    .bind(...params, limit)
    .all();
  return respostaJson({ ok: true, items: res.results || [] }, 200, request, env);
}

async function tratarAdminDevices(request, env, reqUrl) {
  if (!validarAdminBearer(request, env)) {
    return respostaJson({ ok: false, erro: "Token administrativo ausente ou inválido." }, 401, request, env);
  }
  if (!env || !env.DB) return respostaJson({ ok: false, erro: "D1 não configurado" }, 500, request, env);
  const platform = (reqUrl.searchParams.get("platform") || "").trim();
  const limit = Math.max(1, Math.min(200, parseInt(reqUrl.searchParams.get("limit") || "100", 10) || 100));
  const res = platform
    ? await env.DB.prepare("SELECT * FROM device_sessions WHERE platform = ? ORDER BY last_seen_at DESC LIMIT ?").bind(platform, limit).all()
    : await env.DB.prepare("SELECT * FROM device_sessions ORDER BY last_seen_at DESC LIMIT ?").bind(limit).all();
  return respostaJson({ ok: true, items: res.results || [] }, 200, request, env);
}

function extrairEntriesRssYoutube(xmlText) {
  const entries = [];
  const matches = xmlText.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  for (const bloco of matches) {
    const vidM = bloco.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleM = bloco.match(/<title>([^<]+)<\/title>/);
    const pubM = bloco.match(/<published>([^<]+)<\/published>/);
    if (vidM && vidM[1]) {
      const videoId = vidM[1].trim();
      entries.push({
        video_id: videoId,
        title: titleM ? titleM[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').trim() : videoId,
        published_at: pubM ? pubM[1].trim() : "",
        thumbnail_url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      });
    }
  }
  return entries;
}

async function sincronizarYoutubeRss(env, actor = "cron_youtube") {
  if (!env || !env.DB) return { ok: false, inseridos: 0 };
  const traceId = gerarTraceId();
  const agora = Math.floor(Date.now() / 1000);
  let totalInseridos = 0;
  let fontesProcessadas = 0;

  try {
    const res = await env.DB.prepare(
      "SELECT * FROM youtube_sources WHERE is_active = 1 ORDER BY last_synced_at ASC LIMIT 10"
    ).all();
    const fontes = res.results || [];
    for (const f of fontes) {
      fontesProcessadas++;
      const param = f.source_type === "playlist" ? "playlist_id" : "channel_id";
      const feedUrl = `https://www.youtube.com/feeds/videos.xml?${param}=${encodeURIComponent(f.external_id)}`;
      const resp = await fetch(feedUrl, { headers: { "User-Agent": "CineProTV-Sync/2.0" } });
      if (!resp.ok) continue;
      const xml = await resp.text();
      const entries = extrairEntriesRssYoutube(xml);
      let novoLast = f.last_video_id || "";
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        if (i === 0) novoLast = e.video_id;
        if (f.last_video_id && e.video_id === f.last_video_id) break;
        const ins = await env.DB.prepare(
          `INSERT OR IGNORE INTO vod_youtube (source_id, video_id, title, category, thumbnail_url, direct_stream_url, published_at, is_active)
           VALUES (?, ?, ?, ?, ?, '', ?, 1)`
        )
          .bind(f.id, e.video_id, e.title, f.category || "Vídeos", e.thumbnail_url, e.published_at)
          .run();
        if (ins?.meta?.changes) totalInseridos += Number(ins.meta.changes);
      }
      await env.DB.prepare("UPDATE youtube_sources SET last_video_id = ?, last_synced_at = ? WHERE id = ?")
        .bind(novoLast, agora, f.id)
        .run();
    }
    await registrarAuditoria(env, {
      traceId,
      actor,
      action: "youtube_rss_sync",
      entityType: "youtube_sources",
      entityId: String(fontesProcessadas),
      status: "ok",
      details: { fontesProcessadas, totalInseridos },
    });
    return { ok: true, trace_id: traceId, fontes: fontesProcessadas, inseridos: totalInseridos };
  } catch (err) {
    await registrarAuditoria(env, {
      traceId,
      actor,
      action: "youtube_rss_sync",
      entityType: "youtube_sources",
      entityId: String(fontesProcessadas),
      status: "error",
      details: { erro: String(err?.message || err) },
    });
    return { ok: false, trace_id: traceId, erro: String(err?.message || err) };
  }
}

async function executarHealthCheckCanais(env, actor = "cron_health", lote = 8) {
  if (!env || !env.DB) return { ok: false };
  const traceId = gerarTraceId();
  const agora = Math.floor(Date.now() / 1000);
  let testados = 0;
  let falhos = 0;
  let desativados = 0;

  try {
    const res = await env.DB.prepare(
      "SELECT id, uid, name, stream_url, fail_count FROM channels WHERE is_active = 1 ORDER BY updated_at ASC LIMIT ?"
    )
      .bind(lote)
      .all();
    const canais = res.results || [];
    for (const ch of canais) {
      testados++;
      let vivo = false;
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 5000);
        const r = await fetch(ch.stream_url, {
          method: "HEAD",
          redirect: "follow",
          signal: ctrl.signal,
          headers: { "User-Agent": "CineProTV-Health/2.0" },
        });
        clearTimeout(tid);
        if (r.status >= 200 && r.status < 400) {
          vivo = true;
        } else if (r.status === 405) {
          const r2 = await fetch(ch.stream_url, { method: "GET", redirect: "follow" });
          vivo = r2.status >= 200 && r2.status < 400;
        }
      } catch (_) {
        vivo = false;
      }

      if (vivo) {
        await env.DB.prepare("UPDATE channels SET fail_count = 0, updated_at = ? WHERE id = ?")
          .bind(agora, ch.id)
          .run();
      } else {
        falhos++;
        const novoFail = Number(ch.fail_count || 0) + 1;
        const ativo = novoFail >= 3 ? 0 : 1;
        if (ativo === 0) desativados++;
        await env.DB.prepare("UPDATE channels SET fail_count = ?, is_active = ?, updated_at = ? WHERE id = ?")
          .bind(novoFail, ativo, agora, ch.id)
          .run();
      }
    }
    await registrarAuditoria(env, {
      traceId,
      actor,
      action: "channel_health_batch",
      entityType: "channels",
      entityId: `batch_${testados}`,
      status: "ok",
      details: { testados, falhos, desativados },
    });
    return { ok: true, trace_id: traceId, testados, falhos, desativados };
  } catch (err) {
    await registrarAuditoria(env, {
      traceId,
      actor,
      action: "channel_health_batch",
      entityType: "channels",
      entityId: "batch",
      status: "error",
      details: { erro: String(err?.message || err) },
    });
    return { ok: false, trace_id: traceId };
  }
}

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      Promise.all([
        sincronizarYoutubeRss(env, "cron_youtube"),
        executarHealthCheckCanais(env, "cron_health", 8),
      ])
    );
  },

  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return respostaCors(null, 204, {}, request, env, false);
    }

    const reqUrl = new URL(request.url);
    const path = reqUrl.pathname;

    try {
      // Novas rotas públicas multiplataforma (TV-First + Remote + Track)
      if (path === "/api/home" && request.method === "GET") {
        return await tratarHomeApi(request, env);
      }
      if (path === "/api/channels" && request.method === "GET") {
        return await tratarChannelsApi(request, env, reqUrl);
      }
      if (path === "/api/vod" && request.method === "GET") {
        return await tratarVodApi(request, env, reqUrl);
      }
      if (path === "/api/events/live" && request.method === "GET") {
        return await tratarEventsLiveApi(request, env);
      }
      if (path === "/api/epg" && request.method === "GET") {
        return await tratarEpgApi(request, env, reqUrl);
      }
      if (path === "/playlist.m3u8" && request.method === "GET") {
        return await tratarPlaylistM3u8(request, env);
      }
      if (path === "/msx/menu.json" && request.method === "GET") {
        return await tratarMsxMenuJson(request, env);
      }
      if (path === "/api/remote/cmd" && request.method === "POST") {
        return await tratarRemoteCmd(request, env);
      }
      if (path === "/api/remote/poll" && request.method === "GET") {
        return await tratarRemotePoll(request, env, reqUrl);
      }
      if (path === "/api/track/ping" && request.method === "POST") {
        return await tratarTrackPing(request, env);
      }

      // Novas rotas protegidas (Authorization: Bearer <ADMIN_TOKEN>)
      if (path === "/api/admin/events") {
        return await tratarAdminEvents(request, env);
      }
      if (path === "/api/admin/channels") {
        return await tratarAdminChannels(request, env, reqUrl);
      }
      if (path === "/api/admin/youtube-sources") {
        return await tratarAdminYoutubeSources(request, env);
      }
      if (path === "/api/admin/audit" && request.method === "GET") {
        return await tratarAdminAudit(request, env, reqUrl);
      }
      if (path === "/api/admin/devices" && request.method === "GET") {
        return await tratarAdminDevices(request, env, reqUrl);
      }
      if (path === "/api/sync/youtube" && request.method === "POST") {
        if (!validarAdminBearer(request, env)) {
          return respostaJson({ ok: false, erro: "Token administrativo ausente ou inválido." }, 401, request, env);
        }
        const resSync = await sincronizarYoutubeRss(env, "admin");
        return respostaJson(resSync, resSync.ok ? 200 : 500, request, env);
      }

      // Rotas legadas preservadas 100%
      if (path === "/ping") {
        return await tratarPing(request, env, reqUrl);
      }
      if (path === "/painel") {
        return new Response(renderizarPainelHtml(), {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
        });
      }
      if (path === "/api/monitor") {
        return await tratarMonitorApi(request, env, reqUrl);
      }
      if (path === "/api/chaves" && request.method === "POST") {
        return await tratarChavesApi(request, env, reqUrl);
      }
      if (path === "/api/enquete" && request.method === "POST") {
        return await tratarEnqueteApi(request, env);
      }
      if (path === "/api/mensagem_admin" && request.method === "POST") {
        return await tratarMensagemAdminApi(request, env, reqUrl);
      }
      if (path === "/api/sync-clientes-vip") {
        if (!validarAdmin(request, env, reqUrl)) {
          return respostaJson({ ok: false, erro: "Acesso negado" }, 401);
        }
        if (!env || !env.DB) {
          return respostaJson({ ok: false, erro: "Banco D1 não configurado" }, 500);
        }
        await env.DB.prepare(
          "CREATE TABLE IF NOT EXISTS vip_clientes_backup (id INTEGER PRIMARY KEY CHECK (id = 1), payload_json TEXT NOT NULL, atualizado_em INTEGER NOT NULL)"
        ).run();
        if (request.method === "POST") {
          const bruto = await request.text();
          let dadosSync = {};
          try {
            dadosSync = JSON.parse(bruto || "{}");
          } catch {
            return respostaJson({ ok: false, erro: "JSON inválido" }, 400);
          }
          const agoraSync = Math.floor(Date.now() / 1000);
          await env.DB.prepare(
            "INSERT OR REPLACE INTO vip_clientes_backup (id, payload_json, atualizado_em) VALUES (1, ?, ?)"
          )
            .bind(JSON.stringify(dadosSync), agoraSync)
            .run();
          return respostaJson({ ok: true, atualizado_em: agoraSync });
        }
        const regSync = await env.DB.prepare(
          "SELECT payload_json, atualizado_em FROM vip_clientes_backup WHERE id = 1"
        ).first();
        if (!regSync) {
          return respostaJson({ ok: true, dados: null });
        }
        let dadosOut = null;
        try {
          dadosOut = JSON.parse(regSync.payload_json);
        } catch {
          dadosOut = null;
        }
        return respostaJson({ ok: true, atualizado_em: regSync.atualizado_em, dados: dadosOut });
      }

      const targetUrl = reqUrl.searchParams.get("url");

      // Verificação de saúde rápida usada pelo CinePro TV para detectar a ponte ativa
      if (!targetUrl) {
        return respostaJson({
          ok: true,
          servico: "CinePro TV Ponte Nuvem + Telemetria",
          versao: "2.0",
          painel: `${reqUrl.origin}/painel`,
        });
      }

      let parsedTarget;
      try {
        parsedTarget = new URL(targetUrl);
      } catch {
        return respostaCors("URL inválida", 400);
      }

      if (
        (parsedTarget.protocol !== "http:" && parsedTarget.protocol !== "https:") ||
        ehHostPrivado(parsedTarget.hostname)
      ) {
        return respostaCors("Protocolo ou destino não permitido", 403);
      }

      const upstreamHeaders = obterHeadersOrigem(targetUrl);
      const rangeHeader = request.headers.get("Range");
      if (rangeHeader) {
        upstreamHeaders.Range = rangeHeader;
      }

      const upstreamResp = await fetch(targetUrl, {
        method: request.method === "HEAD" ? "HEAD" : "GET",
        headers: upstreamHeaders,
        redirect: "follow",
      });

      const finalUrl = upstreamResp.url || targetUrl;
      const contentType = upstreamResp.headers.get("Content-Type") || "application/octet-stream";
      const ehChave =
        /\.key(\?|$)/i.test(targetUrl) ||
        /\.key(\?|$)/i.test(finalUrl) ||
        /keyfile/i.test(targetUrl);
      const ehM3u8 =
        contentType.toLowerCase().includes("mpegurl") ||
        finalUrl.toLowerCase().includes(".m3u8") ||
        targetUrl.toLowerCase().includes(".m3u8");

      if (!ehChave && ehM3u8 && request.method !== "HEAD") {
        const rawBuf = await upstreamResp.arrayBuffer();
        const texto = new TextDecoder("utf-8", { fatal: false }).decode(rawBuf);
        if (texto.includes("#EXTM3U")) {
          const workerProxyBase = `${reqUrl.origin}/`;
          const linhas = texto.split(/\r?\n/).map((linha) => {
            const limpa = linha.trim();
            if (!limpa) return linha;
            if (limpa.startsWith("#") && limpa.includes('URI="')) {
              return limpa.replace(/URI="([^"]+)"/g, (_, uri) => {
                return `URI="${reescreverUrl(uri, finalUrl, workerProxyBase)}"`;
              });
            }
            if (!limpa.startsWith("#")) {
              return reescreverUrl(limpa, finalUrl, workerProxyBase);
            }
            return limpa;
          });

          return respostaCors(linhas.join("\n"), 200, {
            "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
          });
        }
        return respostaCors(rawBuf, upstreamResp.status, {
          "Content-Type": "application/octet-stream",
        });
      }

      if (ehChave) {
        const keyBuf = await upstreamResp.arrayBuffer();
        return respostaCors(keyBuf, upstreamResp.status, {
          "Content-Type": "application/octet-stream",
        });
      }

      const outHeaders = new Headers(CORS_HEADERS);
      outHeaders.set("Content-Type", contentType);
      const acceptRanges = upstreamResp.headers.get("Accept-Ranges");
      const contentRange = upstreamResp.headers.get("Content-Range");
      const contentLength = upstreamResp.headers.get("Content-Length");
      if (acceptRanges) outHeaders.set("Accept-Ranges", acceptRanges);
      if (contentRange) outHeaders.set("Content-Range", contentRange);
      if (contentLength) outHeaders.set("Content-Length", contentLength);

      return new Response(upstreamResp.body, {
        status: upstreamResp.status,
        headers: outHeaders,
      });
    } catch (err) {
      return respostaCors(`Erro na ponte: ${err.message}`, 502);
    }
  },
};
