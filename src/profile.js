// Profil üretimi — tamamen deterministik: cevaplar + defter → markdown.
// Model yok, ağ yok; aynı girdi her zaman aynı profili üretir.
import { QUESTIONS, optionLabel } from "./questions.js";

const T = {
  tr: {
    title: (name) => (name ? `# Beni Tanı: ${name}` : "# Beni Tanı"),
    whoami: "## Kimim",
    howto: "## Bana nasıl cevap vermelisin",
    expertise: "## Uzmanlık dengem",
    donts: "## Yapma",
    facts: "## Bilmen gereken sabitler",
    goals: "## Şu anki hedeflerim",
    rules: "## Çalışma kurallarım",
    uses: (list) => `Yapay zekâyı en çok şunlar için kullanırım: ${list}.`,
    length: {
      short: "Kısa ve öz cevap ver; önce sonucu söyle, ayrıntıyı ben istersem aç.",
      balanced: "Dengeli uzunlukta cevap ver; ne tek cümle ne sayfalarca.",
      detailed: "Ayrıntılı cevap ver; gerekçelerini ve dayanaklarını da göster."
    },
    tone: {
      formal: "Üslubun resmî olsun.",
      friendly: "Üslubun samimi ve rahat olsun.",
      neutral: ""
    },
    expert: (x) => `Şu konularda uzmanım, temelden anlatma: ${x}.`,
    novice: (x) => `Şu konularda yeniyim, sabırlı ve adım adım anlat: ${x}.`,
    annoy: {
      "long-intros": "Uzun giriş cümleleri kurma; doğrudan konuya gir.",
      apology: "Sürekli özür dileme.",
      emoji: "Emoji kullanma.",
      disclaimers: "Her cevaba uyarı ve çekince ekleme.",
      bullets: "Her şeyi madde işaretine çevirme; düz yazı yaz.",
      flattery: "Övgü ve yağcılık yapma.",
      "counter-questions": "Soruma soruyla dönme; önce elindeki bilgiyle cevap ver."
    },
    footer:
      "---\nBu profil [Beni Tanı](https://github.com/osaycicekglobtech/beni-tani) ile kullanıcının kendi bilgisayarında üretildi."
  },
  en: {
    title: (name) => (name ? `# About me: ${name}` : "# About me"),
    whoami: "## Who I am",
    howto: "## How to answer me",
    expertise: "## My expertise",
    donts: "## Don't",
    facts: "## Facts to remember",
    goals: "## Current goals",
    rules: "## My working rules",
    uses: (list) => `I mostly use AI for: ${list}.`,
    length: {
      short: "Keep answers short and direct; conclusion first, details only if I ask.",
      balanced: "Keep answers balanced in length; neither one line nor pages.",
      detailed: "Give detailed answers; show your reasoning."
    },
    tone: {
      formal: "Keep the tone formal.",
      friendly: "Keep the tone friendly and relaxed.",
      neutral: ""
    },
    expert: (x) => `I'm an expert in: ${x}. Skip the basics there.`,
    novice: (x) => `I'm new to: ${x}. Go step by step and be patient there.`,
    annoy: {
      "long-intros": "No long intro sentences; get to the point.",
      apology: "Don't apologize constantly.",
      emoji: "Don't use emoji.",
      disclaimers: "Don't add disclaimers to every answer.",
      bullets: "Don't turn everything into bullet points; write prose.",
      flattery: "No flattery.",
      "counter-questions": "Don't answer my question with a question; answer with what you have first."
    },
    footer:
      "---\nThis profile was generated locally on the user's computer by [Beni Tanı](https://github.com/osaycicekglobtech/beni-tani)."
  }
};

function questionById(id) {
  return QUESTIONS.find((q) => q.id === id);
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

// Bölümler öncelik sırasıyla: kısa sürüm üretilirken sondakiler önce düşer.
function buildSections(answers, notebook, lang) {
  const t = T[lang] || T.en;
  const sections = [];

  const donts = [];
  for (const id of answers.annoy || []) {
    if (t.annoy[id]) donts.push(`- ${t.annoy[id]}`);
  }
  const never = clean(answers.never);
  if (never) donts.push(...never.split("\n").filter(Boolean).map((l) => `- ${l.trim()}`));
  if (donts.length) sections.push({ priority: 1, title: t.donts, body: donts.join("\n") });

  const howto = [];
  if (t.length[answers.length]) howto.push(`- ${t.length[answers.length]}`);
  if (t.tone[answers.tone]) howto.push(`- ${t.tone[answers.tone]}`);
  if (howto.length) sections.push({ priority: 2, title: t.howto, body: howto.join("\n") });

  const rules = notebook.map((e) => `- ${e.text}`);
  if (rules.length) sections.push({ priority: 3, title: t.rules, body: rules.join("\n") });

  const who = [];
  const work = clean(answers.work);
  if (work) who.push(work);
  const usesQ = questionById("uses");
  const uses = (answers.uses || []).map((id) => optionLabel(usesQ, id, lang));
  if (uses.length) who.push(t.uses(uses.join(", ")));
  if (who.length) sections.push({ priority: 4, title: t.whoami, body: who.join("\n\n") });

  const expertise = [];
  const expert = clean(answers.expert);
  const novice = clean(answers.novice);
  if (expert) expertise.push(`- ${t.expert(expert)}`);
  if (novice) expertise.push(`- ${t.novice(novice)}`);
  if (expertise.length) sections.push({ priority: 5, title: t.expertise, body: expertise.join("\n") });

  const facts = clean(answers.facts);
  if (facts) sections.push({ priority: 6, title: t.facts, body: facts });

  const goals = clean(answers.goals);
  if (goals) sections.push({ priority: 7, title: t.goals, body: goals });

  return sections;
}

export function generateProfile(answers, notebook, lang) {
  const t = T[lang] || T.en;
  const sections = buildSections(answers, notebook, lang);
  const parts = [t.title(clean(answers.name))];
  // Tam profilde doğal okuma sırası: kimlik önce, kurallar sonra.
  const order = [4, 5, 2, 1, 3, 6, 7];
  for (const p of order) {
    for (const s of sections.filter((s) => s.priority === p)) {
      parts.push(`${s.title}\n\n${s.body}`);
    }
  }
  parts.push(t.footer);
  return parts.join("\n\n") + "\n";
}

// Kısa sürüm: ChatGPT/Gemini kişiselleştirme alanları için karakter sınırına
// sığan özet. Bölümler önem sırasıyla eklenir; sınırı aşan bölüm atlanır.
export const SHORT_LIMIT = 1450;

export function generateShort(answers, notebook, lang, limit = SHORT_LIMIT) {
  const t = T[lang] || T.en;
  const sections = buildSections(answers, notebook, lang).sort(
    (a, b) => a.priority - b.priority
  );
  const name = clean(answers.name);
  let out = name ? (lang === "tr" ? `Bana ${name} de.` : `Call me ${name}.`) : "";
  for (const s of sections) {
    const block = `\n\n${s.title.replace(/^## /, "")}:\n${s.body}`;
    if ((out + block).length > limit) continue;
    out += block;
  }
  return out.trim();
}

export function isProfileEmpty(answers, notebook) {
  return buildSections(answers, notebook, "en").length === 0 && !clean(answers.name);
}
