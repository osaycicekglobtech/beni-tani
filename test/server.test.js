import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const HOME = fs.mkdtempSync(path.join(os.tmpdir(), "bt-server-"));
process.env.BENI_TANI_HOME = HOME;
process.env.BENI_TANI_CLAUDE_CONFIG = path.join(HOME, "claude_desktop_config.json");

const { startServer } = await import("../src/server.js");

let server;
let base;

before(async () => {
  const started = await startServer({ port: 0, open: false });
  server = started.server;
  base = started.url;
});

after(() => server.close());

async function post(pathname, body) {
  const res = await fetch(base + pathname, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return { status: res.status, body: await res.json() };
}

test("serves the app shell", async () => {
  const res = await fetch(base + "/");
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Beni Tanı/);
});

test("state starts empty", async () => {
  const res = await fetch(base + "/api/state");
  const state = await res.json();
  assert.equal(state.profile, "");
  assert.equal(state.settings.onboarded, false);
  assert.ok(Array.isArray(state.questions));
});

test("answers produce a profile and a profile.md on disk", async () => {
  await post("/api/settings", { lang: "tr" });
  const { status, body } = await post("/api/answers", {
    answers: { name: "Deneme", length: "short", junk_field: "ignored" }
  });
  assert.equal(status, 200);
  assert.match(body.profile, /# Beni Tanı: Deneme/);
  assert.equal(body.answers.junk_field, undefined, "unknown fields must be dropped");
  assert.equal(body.settings.onboarded, true);
  const onDisk = fs.readFileSync(path.join(HOME, "profile.md"), "utf8");
  assert.match(onDisk, /Deneme/);
});

test("notebook entry lands in the profile", async () => {
  const { body } = await post("/api/notebook", { text: "Kaynak göster." });
  assert.match(body.profile, /- Kaynak göster\./);
});

test("foreign host header is rejected", async () => {
  // fetch Host başlığını ezmeye izin vermez; ham soketle gerçek bir sahte
  // Host gönderiyoruz (DNS rebinding senaryosu).
  const net = await import("node:net");
  const port = Number(new URL(base).port);
  const status = await new Promise((resolve, reject) => {
    const sock = net.connect(port, "127.0.0.1", () => {
      sock.write("GET /api/state HTTP/1.1\r\nHost: evil.example\r\nConnection: close\r\n\r\n");
    });
    let data = "";
    sock.on("data", (d) => (data += d));
    sock.on("end", () => resolve(Number(data.split(" ")[1])));
    sock.on("error", reject);
  });
  assert.equal(status, 403);
});

test("path traversal is blocked", async () => {
  const res = await fetch(base + "/..%2f..%2fpackage.json");
  assert.notEqual(res.status, 200);
});

test("claude connect via api writes isolated config", async () => {
  fs.writeFileSync(process.env.BENI_TANI_CLAUDE_CONFIG, "{}", "utf8");
  const { status, body } = await post("/api/claude/connect", {});
  assert.equal(status, 200);
  assert.equal(body.claude.connected, true);
});
