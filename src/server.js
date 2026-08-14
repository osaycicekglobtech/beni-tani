// Yerel arayüz sunucusu. Yalnız 127.0.0.1'i dinler; dış ağdan erişilemez.
// Host başlığı denetlenir (DNS rebinding'e karşı). Kalıcı servis değildir:
// kullanıcı ayar/profil işi bitince kapatır, MCP tarafı bundan bağımsızdır.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  dataDir,
  getSettings,
  saveSettings,
  getAnswers,
  saveAnswers,
  getNotebook,
  addNotebookEntry,
  removeNotebookEntry,
  getCandidates,
  approveCandidate,
  removeCandidate,
  writeText
} from "./store.js";
import { generateProfile, generateShort, isProfileEmpty } from "./profile.js";
import { QUESTIONS } from "./questions.js";
import * as claude from "./claude.js";

const PUBLIC_DIR = fileURLToPath(new URL("../public", import.meta.url));
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

function hostAllowed(req) {
  const host = String(req.headers.host || "").split(":")[0];
  return host === "127.0.0.1" || host === "localhost" || host === "[::1]";
}

function json(res, code, body) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) throw new Error("body-too-large");
  }
  return raw ? JSON.parse(raw) : {};
}

function regenerateProfileFile() {
  const settings = getSettings();
  const lang = settings.lang || "en";
  const profile = generateProfile(getAnswers(), getNotebook(), lang);
  writeText("profile.md", profile);
  return profile;
}

export function buildState() {
  const settings = getSettings();
  const answers = getAnswers();
  const notebook = getNotebook();
  const candidates = getCandidates();
  const lang = settings.lang || "en";
  const empty = isProfileEmpty(answers, notebook);
  return {
    settings,
    answers,
    notebook,
    candidates,
    questions: QUESTIONS,
    profile: empty ? "" : generateProfile(answers, notebook, lang),
    short: empty ? "" : generateShort(answers, notebook, lang),
    claude: claude.status(),
    dataDir: dataDir(),
    version: "0.1.0"
  };
}

async function handleApi(req, res, url) {
  const route = `${req.method} ${url.pathname}`;

  if (route === "GET /api/state") return json(res, 200, buildState());

  if (route === "POST /api/settings") {
    const body = await readBody(req);
    const settings = saveSettings({
      ...(body.lang !== undefined && { lang: body.lang === "tr" ? "tr" : "en" }),
      ...(body.onboarded !== undefined && { onboarded: Boolean(body.onboarded) })
    });
    if (!isProfileEmpty(getAnswers(), getNotebook())) regenerateProfileFile();
    return json(res, 200, { settings });
  }

  if (route === "POST /api/answers") {
    const body = await readBody(req);
    if (typeof body.answers !== "object" || body.answers === null) {
      return json(res, 400, { error: "answers-required" });
    }
    const known = new Set(QUESTIONS.map((q) => q.id));
    const clean = {};
    for (const [k, v] of Object.entries(body.answers)) {
      if (known.has(k)) clean[k] = v;
    }
    saveAnswers(clean);
    saveSettings({ onboarded: true });
    regenerateProfileFile();
    return json(res, 200, buildState());
  }

  if (route === "POST /api/notebook") {
    const body = await readBody(req);
    const text = String(body.text || "").trim();
    if (!text) return json(res, 400, { error: "text-required" });
    addNotebookEntry(text, "user");
    regenerateProfileFile();
    return json(res, 200, buildState());
  }

  if (route === "POST /api/notebook/remove") {
    const body = await readBody(req);
    removeNotebookEntry(String(body.id || ""));
    regenerateProfileFile();
    return json(res, 200, buildState());
  }

  if (route === "POST /api/candidates/approve") {
    const body = await readBody(req);
    const entry = approveCandidate(String(body.id || ""));
    if (!entry) return json(res, 404, { error: "not-found" });
    regenerateProfileFile();
    return json(res, 200, buildState());
  }

  if (route === "POST /api/candidates/remove") {
    const body = await readBody(req);
    removeCandidate(String(body.id || ""));
    return json(res, 200, buildState());
  }

  if (route === "POST /api/claude/connect") {
    const result = claude.connect();
    return json(res, result.ok ? 200 : 400, { result, claude: claude.status() });
  }

  if (route === "POST /api/claude/disconnect") {
    const result = claude.disconnect();
    return json(res, 200, { result, claude: claude.status() });
  }

  return json(res, 404, { error: "not-found" });
}

function serveStatic(res, pathname) {
  const rel = pathname === "/" ? "index.html" : pathname.slice(1);
  const target = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!target.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end();
  }
  let data;
  try {
    data = fs.readFileSync(target);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("not found");
  }
  res.writeHead(200, {
    "Content-Type": MIME[path.extname(target)] || "application/octet-stream"
  });
  res.end(data);
}

export function createServer() {
  return http.createServer(async (req, res) => {
    if (!hostAllowed(req)) {
      res.writeHead(403, { "Content-Type": "text/plain" });
      return res.end("forbidden");
    }
    const url = new URL(req.url, "http://127.0.0.1");
    try {
      if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
      return serveStatic(res, url.pathname);
    } catch (err) {
      return json(res, 400, { error: String(err.message || err) });
    }
  });
}

export const DEFAULT_PORT = 5252;

export function startServer({ port = DEFAULT_PORT, open = true } = {}) {
  const server = createServer();
  return new Promise((resolve) => {
    server.on("error", (err) => {
      if (err.code === "EADDRINUSE" && port !== 0) {
        // Sabit port doluysa boş bir porta düş; adresi her durumda yazdırırız.
        server.listen(0, "127.0.0.1");
      } else {
        throw err;
      }
    });
    server.listen(port, "127.0.0.1", () => {
      const actual = server.address().port;
      const url = `http://127.0.0.1:${actual}`;
      console.log(`Beni Tanı → ${url}`);
      if (open) openBrowser(url);
      resolve({ server, url, port: actual });
    });
  });
}

function openBrowser(url) {
  import("node:child_process").then(({ spawn }) => {
    const cmd =
      process.platform === "darwin"
        ? ["open", [url]]
        : process.platform === "win32"
          ? ["cmd", ["/c", "start", "", url]]
          : ["xdg-open", [url]];
    try {
      spawn(cmd[0], cmd[1], { stdio: "ignore", detached: true }).unref();
    } catch {
      // tarayıcı açılamadıysa adres zaten konsolda yazılı
    }
  });
}
