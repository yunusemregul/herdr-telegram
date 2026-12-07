import http from "node:http";

export function startFake() {
  const updates = [];
  const calls = [];
  const rules = [];
  const stored = new Map();
  const downloads = [];
  let nextUpdate = 1;
  let nextMessage = 5000;
  let nextThread = 900;
  const usage = { requests: [], reply: () => ({ status: 500, body: {} }) };
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const raw = Buffer.concat(chunks);
    const send = (code, value, headers = {}) => {
      res.writeHead(code, { "content-type": "application/json", ...headers });
      res.end(JSON.stringify(value));
    };
    if (req.url === "/usage") {
      usage.requests.push({ at: Date.now(), headers: req.headers });
      const { status, body, headers } = usage.reply(usage.requests.length);
      return send(status, body, headers);
    }
    if (req.url.startsWith("/file/")) {
      downloads.push(req.url);
      const wanted = [...stored.values()].find((item) => req.url.endsWith(`/${item.path}`));
      res.writeHead(200);
      return res.end(wanted ? wanted.bytes : Buffer.alloc(2000, 1));
    }
    const match = req.url.match(/^\/bot[^/]+\/(\w+)$/);
    if (!match) return send(404, { ok: false, error_code: 404 });
    const method = match[1];
    let payload = {};
    let files = {};
    const type = req.headers["content-type"] || "";
    if (type.startsWith("multipart/form-data")) {
      const form = await new Response(raw, { headers: { "content-type": type } }).formData();
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") payload[key] = value;
        else files[key] = { name: value.name, type: value.type, bytes: Buffer.from(await value.arrayBuffer()) };
      }
      if (payload.media) payload.media = JSON.parse(payload.media);
    } else {
      try {
        payload = JSON.parse(raw.toString("utf8"));
      } catch {}
    }
    const call = { method, payload, files, at: Date.now() };
    calls.push(call);
    for (const rule of rules) {
      const result = rule(call);
      if (result) return send(result.code, { ok: false, error_code: result.code, description: result.description || "error" });
    }
    if (method === "getUpdates") {
      const offset = payload.offset || 0;
      const end = Date.now() + Math.min(400, (payload.timeout || 0) * 1000);
      while (Date.now() < end && !updates.some((u) => u.update_id >= offset)) await new Promise((r) => setTimeout(r, 40));
      return send(200, { ok: true, result: updates.filter((u) => u.update_id >= offset) });
    }
    if (method === "getMe") return send(200, { ok: true, result: { id: 123456, is_bot: true, username: "test_bot" } });
    if (method === "getWebhookInfo") return send(200, { ok: true, result: { url: "" } });
    if (method === "getChat") return send(200, { ok: true, result: { id: payload.chat_id, type: "supergroup", is_forum: true } });
    if (method === "getChatMember") return send(200, { ok: true, result: { status: "administrator", can_manage_topics: true } });
    if (method === "getFile" && stored.has(payload.file_id)) {
      const item = stored.get(payload.file_id);
      if (item.tooBig) return send(400, { ok: false, error_code: 400, description: "Bad Request: file is too big" });
      return send(200, { ok: true, result: { file_id: payload.file_id, file_size: item.bytes.length, file_path: item.path } });
    }
    if (method === "getFile") return send(200, { ok: true, result: { file_id: payload.file_id, file_size: 2000, file_path: `voice/${payload.file_id}.oga` } });
    if (method === "createForumTopic") return send(200, { ok: true, result: { message_thread_id: nextThread++, name: payload.name } });
    if (method === "sendMediaGroup") return send(200, { ok: true, result: payload.media.map(() => ({ message_id: nextMessage++ })) });
    if (/^send(Message|Photo|Document|Audio|Voice)$/.test(method)) return send(200, { ok: true, result: { message_id: nextMessage++ } });
    return send(200, { ok: true, result: true });
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      resolve({
        port,
        base: `http://127.0.0.1:${port}`,
        calls,
        rules,
        usage,
        files: stored,
        downloads,
        stop() {
          server.closeAllConnections?.();
          server.close();
        },
        push(update) {
          updates.push({ update_id: nextUpdate++, ...update });
        },
        message(message) {
          this.push({ message: { chat: { id: -1001, type: "supergroup" }, from: { id: 42 }, date: Math.floor(Date.now() / 1000), ...message } });
        },
      });
    });
  });
}
