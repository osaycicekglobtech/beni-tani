// Veri katmanı — her şey kullanıcının makinesinde, düz dosyalarda durur.
// Kök dizin: ~/.beni-tani (testler BENI_TANI_HOME ile izole çalışır).
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";

export function dataDir() {
  return process.env.BENI_TANI_HOME || path.join(os.homedir(), ".beni-tani");
}

function filePath(name) {
  return path.join(dataDir(), name);
}

function ensureDir() {
  fs.mkdirSync(dataDir(), { recursive: true });
}

// Bozuk dosya asla çökertmez: parse edilemeyen dosya .corrupt-<ts> olarak
// kenara alınır ve varsayılan değerle devam edilir.
function readJson(name, fallback) {
  const p = filePath(name);
  let raw;
  try {
    raw = fs.readFileSync(p, "utf8");
  } catch {
    return structuredClone(fallback);
  }
  try {
    return JSON.parse(raw);
  } catch {
    try {
      fs.renameSync(p, `${p}.corrupt-${Date.now()}`);
    } catch {
      // kenara alınamadıysa da varsayılanla devam
    }
    return structuredClone(fallback);
  }
}

// Atomik yazım: önce geçici dosya, sonra rename.
function writeJson(name, value) {
  ensureDir();
  const p = filePath(name);
  const tmp = `${p}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, p);
}

export function writeText(name, text) {
  ensureDir();
  const p = filePath(name);
  const tmp = `${p}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, text, "utf8");
  fs.renameSync(tmp, p);
}

export function readText(name) {
  try {
    return fs.readFileSync(filePath(name), "utf8");
  } catch {
    return null;
  }
}

const DEFAULT_SETTINGS = { lang: null, onboarded: false };

export function getSettings() {
  return { ...DEFAULT_SETTINGS, ...readJson("settings.json", {}) };
}

export function saveSettings(patch) {
  const next = { ...getSettings(), ...patch };
  writeJson("settings.json", next);
  return next;
}

export function getAnswers() {
  return readJson("answers.json", {});
}

export function saveAnswers(answers) {
  writeJson("answers.json", answers);
  return answers;
}

// Defter: kullanıcının onayladığı çalışma kuralları.
export function getNotebook() {
  return readJson("notebook.json", []);
}

export function addNotebookEntry(text, source = "user") {
  const entries = getNotebook();
  const entry = {
    id: crypto.randomUUID(),
    text: String(text).trim(),
    source,
    addedAt: new Date().toISOString()
  };
  entries.push(entry);
  writeJson("notebook.json", entries);
  return entry;
}

export function removeNotebookEntry(id) {
  const entries = getNotebook().filter((e) => e.id !== id);
  writeJson("notebook.json", entries);
  return entries;
}

// Adaylar: yapay zekânın record_lesson ile yazdıkları. Profile DOĞRUDAN girmez;
// iki kanıt kuralı + kullanıcı onayı ile deftere terfi eder.
export function getCandidates() {
  return readJson("candidates.json", []);
}

export function normalizeLesson(text) {
  return String(text)
    .toLocaleLowerCase("tr")
    .replace(/[.,;:!?"'()\[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const READY_EVIDENCE = 2;

export function recordLesson(text, note = "") {
  const trimmed = String(text).trim();
  if (!trimmed) return { error: "empty" };
  const candidates = getCandidates();
  const normalized = normalizeLesson(trimmed);
  let candidate = candidates.find((c) => c.normalized === normalized);
  if (candidate) {
    candidate.evidence.push({ date: new Date().toISOString(), note });
    candidate.count = candidate.evidence.length;
  } else {
    candidate = {
      id: crypto.randomUUID(),
      text: trimmed,
      normalized,
      evidence: [{ date: new Date().toISOString(), note }],
      count: 1
    };
    candidates.push(candidate);
  }
  candidate.ready = candidate.count >= READY_EVIDENCE;
  writeJson("candidates.json", candidates);
  return { candidate };
}

export function approveCandidate(id) {
  const candidates = getCandidates();
  const candidate = candidates.find((c) => c.id === id);
  if (!candidate) return null;
  const entry = addNotebookEntry(candidate.text, "ai");
  writeJson(
    "candidates.json",
    candidates.filter((c) => c.id !== id)
  );
  return entry;
}

export function removeCandidate(id) {
  const candidates = getCandidates().filter((c) => c.id !== id);
  writeJson("candidates.json", candidates);
  return candidates;
}
