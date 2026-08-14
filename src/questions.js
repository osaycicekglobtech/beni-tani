// Tanışma sihirbazının soruları. Her soru atlanabilir; boş bırakılan bölüm
// profile hiç girmez. Metinler TR/EN — profil dili settings.lang'dan gelir.
export const QUESTIONS = [
  {
    id: "name",
    type: "text",
    label: {
      tr: "Sana nasıl hitap etsin?",
      en: "What should the AI call you?"
    },
    hint: {
      tr: "Adın ya da takma adın.",
      en: "Your name or nickname."
    }
  },
  {
    id: "work",
    type: "textarea",
    label: {
      tr: "Ne iş yapıyorsun, kendini nasıl tanımlarsın?",
      en: "What do you do? How would you describe yourself?"
    },
    hint: {
      tr: "Bir iki cümle yeter. Örn: \"Ankara'da avukatım, kendi büromu işletiyorum.\"",
      en: "One or two sentences. E.g. \"I'm a nurse in Boston, mother of two.\""
    }
  },
  {
    id: "uses",
    type: "multi",
    label: {
      tr: "Yapay zekâyı en çok ne için kullanıyorsun?",
      en: "What do you mostly use AI for?"
    },
    options: [
      { id: "writing", tr: "İş yazıları (e-posta, rapor, dilekçe)", en: "Work writing (emails, reports)" },
      { id: "coding", tr: "Kod / teknik işler", en: "Coding / technical work" },
      { id: "learning", tr: "Öğrenme ve araştırma", en: "Learning and research" },
      { id: "daily", tr: "Günlük sorular", en: "Everyday questions" },
      { id: "creative", tr: "Yaratıcı işler (metin, fikir)", en: "Creative work (writing, ideas)" },
      { id: "translation", tr: "Çeviri", en: "Translation" },
      { id: "planning", tr: "Plan ve organizasyon", en: "Planning and organizing" }
    ]
  },
  {
    id: "length",
    type: "choice",
    label: {
      tr: "Cevaplar nasıl olsun?",
      en: "How long should answers be?"
    },
    options: [
      { id: "short", tr: "Kısa ve öz — önce sonuç", en: "Short and direct — conclusion first" },
      { id: "balanced", tr: "Dengeli", en: "Balanced" },
      { id: "detailed", tr: "Ayrıntılı — gerekçeleriyle", en: "Detailed — with reasoning" }
    ]
  },
  {
    id: "tone",
    type: "choice",
    label: {
      tr: "Üslup nasıl olsun?",
      en: "What tone do you prefer?"
    },
    options: [
      { id: "formal", tr: "Resmî", en: "Formal" },
      { id: "friendly", tr: "Samimi", en: "Friendly" },
      { id: "neutral", tr: "Fark etmez", en: "No preference" }
    ]
  },
  {
    id: "expert",
    type: "text",
    label: {
      tr: "Hangi konularda uzmansın?",
      en: "What are you an expert in?"
    },
    hint: {
      tr: "Bu konularda sana temelden anlatmasın. Örn: hukuk, muhasebe.",
      en: "The AI will skip the basics on these. E.g. law, accounting."
    }
  },
  {
    id: "novice",
    type: "text",
    label: {
      tr: "Hangi konularda yenisin?",
      en: "What are you new to?"
    },
    hint: {
      tr: "Bu konularda sabırlı ve adım adım anlatsın. Örn: teknoloji, İngilizce.",
      en: "The AI will go step by step on these. E.g. technology, taxes."
    }
  },
  {
    id: "annoy",
    type: "multi",
    label: {
      tr: "Yapay zekânın seni yoran huyları hangileri?",
      en: "Which AI habits annoy you?"
    },
    options: [
      { id: "long-intros", tr: "Uzun giriş cümleleri", en: "Long intro sentences" },
      { id: "apology", tr: "Sürekli özür dilemesi", en: "Constant apologizing" },
      { id: "emoji", tr: "Emoji kullanması", en: "Using emoji" },
      { id: "disclaimers", tr: "Her cevapta uyarı/çekince eklemesi", en: "Disclaimers in every answer" },
      { id: "bullets", tr: "Her şeyi madde madde yazması", en: "Turning everything into bullet points" },
      { id: "flattery", tr: "Övgü ve yağcılık", en: "Flattery" },
      { id: "counter-questions", tr: "Soruma soruyla dönmesi", en: "Answering questions with questions" }
    ]
  },
  {
    id: "never",
    type: "textarea",
    label: {
      tr: "Asla yapmaması gereken bir şey var mı?",
      en: "Anything the AI should never do?"
    },
    hint: {
      tr: "Örn: \"Sağlık verilerim hakkında yorum yapma.\"",
      en: "E.g. \"Never comment on my health data.\""
    }
  },
  {
    id: "facts",
    type: "textarea",
    label: {
      tr: "Bilmesini istediğin sabitler neler?",
      en: "Any facts it should always know?"
    },
    hint: {
      tr: "Yalnız paylaşmak istediklerini yaz. Örn: şehir, çalışma saatleri, aile.",
      en: "Only what you're comfortable sharing. E.g. city, working hours, family."
    }
  },
  {
    id: "goals",
    type: "textarea",
    label: {
      tr: "Şu an peşinde olduğun hedefler neler?",
      en: "What are you working toward right now?"
    },
    hint: {
      tr: "Örn: \"İngilizcemi ilerletmek, yeni iş kurmak.\"",
      en: "E.g. \"Improving my English, starting a business.\""
    }
  }
];

export function optionLabel(question, optionId, lang) {
  const opt = (question.options || []).find((o) => o.id === optionId);
  return opt ? opt[lang] || opt.en : optionId;
}
