import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

// Her test dosyası izole bir veri dizininde çalışır; gerçek ~/.beni-tani'ye dokunulmaz.
const HOME = fs.mkdtempSync(path.join(os.tmpdir(), "bt-store-"));
process.env.BENI_TANI_HOME = HOME;

const store = await import("../src/store.js");

beforeEach(() => {
  for (const f of fs.readdirSync(HOME)) fs.rmSync(path.join(HOME, f), { force: true });
});

test("settings roundtrip and defaults", () => {
  assert.equal(store.getSettings().lang, null);
  store.saveSettings({ lang: "tr" });
  assert.equal(store.getSettings().lang, "tr");
  assert.equal(store.getSettings().onboarded, false);
});

test("corrupt json is moved aside, not fatal", () => {
  fs.writeFileSync(path.join(HOME, "answers.json"), "{broken", "utf8");
  assert.deepEqual(store.getAnswers(), {});
  const corrupted = fs.readdirSync(HOME).filter((f) => f.startsWith("answers.json.corrupt-"));
  assert.equal(corrupted.length, 1);
});

test("notebook add and remove", () => {
  const entry = store.addNotebookEntry("Emoji kullanma.");
  assert.equal(store.getNotebook().length, 1);
  assert.equal(store.getNotebook()[0].source, "user");
  store.removeNotebookEntry(entry.id);
  assert.equal(store.getNotebook().length, 0);
});

test("two-evidence rule: same lesson merges, second evidence marks ready", () => {
  const first = store.recordLesson("Cevaplara emoji koyma.");
  assert.equal(first.candidate.count, 1);
  assert.equal(first.candidate.ready, false);

  // Normalize: büyük/küçük harf ve noktalama farkı aynı derse sayılır.
  const second = store.recordLesson("cevaplara EMOJİ koyma");
  assert.equal(store.getCandidates().length, 1);
  assert.equal(second.candidate.count, 2);
  assert.equal(second.candidate.ready, true);
});

test("different lessons stay separate", () => {
  store.recordLesson("Emoji kullanma.");
  store.recordLesson("Kısa cevap ver.");
  assert.equal(store.getCandidates().length, 2);
});

test("approve moves candidate to notebook with ai source", () => {
  const { candidate } = store.recordLesson("Kısa cevap ver.");
  const entry = store.approveCandidate(candidate.id);
  assert.equal(entry.source, "ai");
  assert.equal(store.getCandidates().length, 0);
  assert.equal(store.getNotebook()[0].text, "Kısa cevap ver.");
});

test("empty lesson is rejected", () => {
  assert.equal(store.recordLesson("   ").error, "empty");
  assert.equal(store.getCandidates().length, 0);
});
