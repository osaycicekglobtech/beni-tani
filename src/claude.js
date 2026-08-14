// Claude Desktop bağlantısı: yapılandırma dosyasına beni-tani MCP kaydını
// ekler/kaldırır. Kullanıcının mevcut kayıtlarına dokunmaz; yazmadan önce
// yedek alır; parse edilemeyen dosyayı ASLA ezmez.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const SERVER_KEY = "beni-tani";

export function claudeConfigPath() {
  if (process.env.BENI_TANI_CLAUDE_CONFIG) return process.env.BENI_TANI_CLAUDE_CONFIG;
  const home = os.homedir();
  switch (process.platform) {
    case "darwin":
      return path.join(home, "Library", "Application Support", "Claude", "claude_desktop_config.json");
    case "win32":
      return path.join(process.env.APPDATA || path.join(home, "AppData", "Roaming"), "Claude", "claude_desktop_config.json");
    default:
      return path.join(home, ".config", "Claude", "claude_desktop_config.json");
  }
}

// Claude'un başlatacağı komut: bu Node çalıştırılabilir dosyası (mutlak yol —
// GUI uygulamalar dar PATH görür, "node" komutu bulunmayabilir) + mcp girişi.
export function mcpCommand() {
  const entry = fileURLToPath(new URL("../bin/beni-tani.js", import.meta.url));
  return { command: process.execPath, args: [entry, "mcp"] };
}

function readConfig(p) {
  let raw;
  try {
    raw = fs.readFileSync(p, "utf8");
  } catch {
    return { config: {}, missing: true };
  }
  try {
    return { config: JSON.parse(raw) };
  } catch {
    return { unreadable: true };
  }
}

export function status() {
  const p = claudeConfigPath();
  const installed = fs.existsSync(path.dirname(p));
  const r = readConfig(p);
  if (r.unreadable) return { installed, connected: false, unreadable: true, path: p };
  const entry = r.config?.mcpServers?.[SERVER_KEY];
  const expected = mcpCommand();
  const current = entry && entry.args?.[0] === expected.args[0] && entry.args?.[1] === expected.args[1];
  return { installed, connected: Boolean(entry), current: Boolean(current), path: p };
}

export function connect() {
  const p = claudeConfigPath();
  if (!fs.existsSync(path.dirname(p))) {
    // Claude Desktop kurulu görünmüyor; kullanıcı adına dizin uydurmayız.
    return { ok: false, error: "claude-not-found", path: p };
  }
  const r = readConfig(p);
  if (r.unreadable) return { ok: false, error: "config-unreadable", path: p };
  const config = r.config;
  if (!r.missing) {
    try {
      fs.copyFileSync(p, `${p}.bt-backup`);
    } catch {
      return { ok: false, error: "backup-failed", path: p };
    }
  }
  config.mcpServers = config.mcpServers || {};
  config.mcpServers[SERVER_KEY] = mcpCommand();
  const tmp = `${p}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(config, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, p);
  return { ok: true, path: p };
}

export function disconnect() {
  const p = claudeConfigPath();
  const r = readConfig(p);
  if (r.missing || r.unreadable) return { ok: true, path: p };
  const config = r.config;
  if (config.mcpServers && SERVER_KEY in config.mcpServers) {
    delete config.mcpServers[SERVER_KEY];
    const tmp = `${p}.tmp-${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify(config, null, 2) + "\n", "utf8");
    fs.renameSync(tmp, p);
  }
  return { ok: true, path: p };
}
