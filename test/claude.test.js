import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

// Gerçek Claude yapılandırmasına dokunmadan izole dosyada test.
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "bt-claude-"));
const CONFIG = path.join(DIR, "claude_desktop_config.json");
process.env.BENI_TANI_CLAUDE_CONFIG = CONFIG;

const claude = await import("../src/claude.js");

beforeEach(() => {
  for (const f of fs.readdirSync(DIR)) fs.rmSync(path.join(DIR, f), { force: true });
});

test("connect creates entry and preserves existing servers", () => {
  fs.writeFileSync(
    CONFIG,
    JSON.stringify({ mcpServers: { other: { command: "x", args: [] } }, theme: "dark" }),
    "utf8"
  );
  const r = claude.connect();
  assert.equal(r.ok, true);
  const config = JSON.parse(fs.readFileSync(CONFIG, "utf8"));
  assert.ok(config.mcpServers["beni-tani"]);
  assert.ok(config.mcpServers.other, "existing server must survive");
  assert.equal(config.theme, "dark", "unrelated keys must survive");
  assert.equal(config.mcpServers["beni-tani"].command, process.execPath);
  assert.match(config.mcpServers["beni-tani"].args[0], /beni-tani\.js$/);
  assert.equal(config.mcpServers["beni-tani"].args[1], "mcp");
});

test("connect backs up existing config", () => {
  fs.writeFileSync(CONFIG, "{}", "utf8");
  claude.connect();
  assert.ok(fs.existsSync(`${CONFIG}.bt-backup`));
});

test("connect refuses to touch unreadable config", () => {
  fs.writeFileSync(CONFIG, "{not json", "utf8");
  const r = claude.connect();
  assert.equal(r.ok, false);
  assert.equal(r.error, "config-unreadable");
  assert.equal(fs.readFileSync(CONFIG, "utf8"), "{not json", "file must be untouched");
});

test("connect works when config file does not exist yet", () => {
  const r = claude.connect();
  assert.equal(r.ok, true);
  const config = JSON.parse(fs.readFileSync(CONFIG, "utf8"));
  assert.ok(config.mcpServers["beni-tani"]);
});

test("status reflects connection", () => {
  assert.equal(claude.status().connected, false);
  claude.connect();
  const s = claude.status();
  assert.equal(s.connected, true);
  assert.equal(s.current, true);
});

test("disconnect removes only our entry", () => {
  fs.writeFileSync(CONFIG, JSON.stringify({ mcpServers: { other: { command: "x" } } }), "utf8");
  claude.connect();
  claude.disconnect();
  const config = JSON.parse(fs.readFileSync(CONFIG, "utf8"));
  assert.equal("beni-tani" in config.mcpServers, false);
  assert.ok(config.mcpServers.other);
});
