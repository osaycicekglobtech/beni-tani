import { test } from "node:test";
import assert from "node:assert/strict";
import { generateProfile, generateShort, isProfileEmpty, SHORT_LIMIT } from "../src/profile.js";

const FULL_ANSWERS = {
  name: "Mehmet",
  work: "Güvenlik şirketi işletiyorum.",
  uses: ["writing", "daily"],
  length: "short",
  tone: "friendly",
  expert: "özel güvenlik mevzuatı",
  novice: "teknoloji",
  annoy: ["emoji", "long-intros"],
  never: "Fiyat tekliflerimi tahmin etme.",
  facts: "Ankara'da yaşıyorum.",
  goals: "Yeni şube açmak."
};

test("full profile contains every answered section (tr)", () => {
  const md = generateProfile(FULL_ANSWERS, [], "tr");
  assert.match(md, /# Beni Tanı: Mehmet/);
  assert.match(md, /Güvenlik şirketi işletiyorum\./);
  assert.match(md, /İş yazıları/);
  assert.match(md, /Kısa ve öz cevap ver/);
  assert.match(md, /samimi/);
  assert.match(md, /özel güvenlik mevzuatı/);
  assert.match(md, /adım adım/);
  assert.match(md, /Emoji kullanma\./);
  assert.match(md, /Fiyat tekliflerimi tahmin etme\./);
  assert.match(md, /Ankara'da yaşıyorum\./);
  assert.match(md, /Yeni şube açmak\./);
});

test("empty answers produce empty-profile signal", () => {
  assert.equal(isProfileEmpty({}, []), true);
  assert.equal(isProfileEmpty(FULL_ANSWERS, []), false);
  assert.equal(isProfileEmpty({}, [{ text: "kural" }]), false);
});

test("skipped sections are omitted entirely", () => {
  const md = generateProfile({ name: "Ayşe", length: "short" }, [], "tr");
  assert.doesNotMatch(md, /## Kimim/);
  assert.doesNotMatch(md, /## Yapma/);
  assert.match(md, /## Bana nasıl cevap vermelisin/);
});

test("notebook entries appear as working rules", () => {
  const md = generateProfile({ name: "X" }, [{ text: "Sayıları kaynaklı ver." }], "en");
  assert.match(md, /## My working rules/);
  assert.match(md, /- Sayıları kaynaklı ver\./);
});

test("english template used for en", () => {
  const md = generateProfile(FULL_ANSWERS, [], "en");
  assert.match(md, /# About me: Mehmet/);
  assert.match(md, /Keep answers short/);
});

test("short version respects the character limit", () => {
  const longAnswers = {
    ...FULL_ANSWERS,
    facts: "x".repeat(2000),
    goals: "y".repeat(2000)
  };
  const short = generateShort(longAnswers, [], "tr");
  assert.ok(short.length <= SHORT_LIMIT, `short is ${short.length} chars`);
  // En öncelikli bölüm (Yapma) her durumda sığmalı.
  assert.match(short, /Emoji kullanma\./);
});

test("short version keeps highest-priority content when space is tight", () => {
  const short = generateShort(FULL_ANSWERS, [], "tr", 200);
  assert.ok(short.length <= 200);
  assert.match(short, /Mehmet/);
});

test("deterministic: same input, same output", () => {
  const a = generateProfile(FULL_ANSWERS, [], "tr");
  const b = generateProfile(FULL_ANSWERS, [], "tr");
  assert.equal(a, b);
});
