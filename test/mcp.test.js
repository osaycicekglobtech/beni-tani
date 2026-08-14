import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const HOME = fs.mkdtempSync(path.join(os.tmpdir(), "bt-mcp-"));
process.env.BENI_TANI_HOME = HOME;

const { getProfileText, recordLessonText } = await import("../src/mcp.js");
const store = await import("../src/store.js");

beforeEach(() => {
  for (const f of fs.readdirSync(HOME)) fs.rmSync(path.join(HOME, f), { force: true });
});

test("get_profile explains when no profile exists", () => {
  const text = getProfileText();
  assert.match(text, /has not completed/);
});

test("get_profile returns the profile in the user's language", () => {
  store.saveSettings({ lang: "tr" });
  store.saveAnswers({ name: "Osman", length: "short" });
  const text = getProfileText();
  assert.match(text, /# Beni Tanı: Osman/);
  assert.match(text, /Kısa ve öz/);
});

test("record_lesson stores a candidate and reports evidence", () => {
  const msg1 = recordLessonText("Emoji kullanma.", "user said so");
  assert.match(msg1, /evidence: 1/);
  assert.match(msg1, /will NOT take effect/);
  const msg2 = recordLessonText("emoji kullanma", "");
  assert.match(msg2, /evidence: 2/);
  assert.equal(store.getCandidates().length, 1);
  assert.equal(store.getCandidates()[0].ready, true);
});

test("candidate does not leak into profile before approval", () => {
  store.saveSettings({ lang: "tr" });
  store.saveAnswers({ name: "Osman" });
  recordLessonText("Kısa cevap ver.", "");
  assert.doesNotMatch(getProfileText(), /Kısa cevap ver/);
  const id = store.getCandidates()[0].id;
  store.approveCandidate(id);
  assert.match(getProfileText(), /Kısa cevap ver/);
});
