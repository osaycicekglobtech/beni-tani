/* Beni Tanı arayüzü — çerçevesiz, tek dosya. Sunucu 127.0.0.1'de. */
"use strict";

const UI = {
  tr: {
    appName: "Beni Tanı",
    tagline: "Yapay zekân seni tanısın. Her şey bu bilgisayarda kalır.",
    pickLang: "Dil seç / Choose language",
    start: "Başla",
    wizardTitle: "Tanışalım",
    wizardSub: "Cevaplar yalnız bu bilgisayara yazılır. İstemediğin soruyu atla.",
    back: "Geri",
    next: "İleri",
    skip: "Atla",
    finish: "Bitir",
    qOf: (i, n) => `Soru ${i} / ${n}`,
    tabs: { profile: "Profil", notebook: "Defter", candidates: "Öneriler", connect: "Bağlantı" },
    profileTitle: "Beni Tanı metnin",
    profileSub: "Bu metin cevaplarından üretildi. Yapay zekân bunu okuyunca seni tanır.",
    copyFull: "Tam metni kopyala",
    copyShort: "Kısa sürümü kopyala",
    copied: "Kopyalandı ✓",
    editAnswers: "Cevaplarımı değiştir",
    emptyProfile: "Henüz profil yok. Tanışma sorularını doldurarak başla.",
    startWizard: "Sorulara başla",
    shortInfo: (n) => `Kısa sürüm ${n} karakter — ChatGPT ve Gemini'nin kişiselleştirme alanlarına sığar.`,
    notebookTitle: "Çalışma defterin",
    notebookSub: "Yapay zekâya hep tekrarladığın kuralları buraya yaz; profiline eklenir.",
    notebookPlaceholder: "Örn: Cevaplara emoji koyma.",
    add: "Ekle",
    delete: "Sil",
    sourceUser: "sen ekledin",
    sourceAi: "yapay zekâ önerdi, sen onayladın",
    candidatesTitle: "Yapay zekânın önerileri",
    candidatesSub: "Bağlı yapay zekâ, senden öğrendiklerini buraya yazar. Sen onaylamadan profiline girmez.",
    candidatesEmpty: "Henüz öneri yok. Claude'a bağlandıktan sonra, sohbetlerde yaptığın düzeltmeler burada birikir.",
    evidence: (n) => `${n} kanıt`,
    ready: "onaya hazır",
    approve: "Profile ekle",
    reject: "Sil",
    connectTitle: "Yapay zekâna bağla",
    claudeDesktop: "Claude Desktop",
    connected: "Bağlı",
    notConnected: "Bağlı değil",
    connect: "Bağla",
    disconnect: "Bağlantıyı kaldır",
    restartNote: "Bağladıktan sonra Claude Desktop'ı kapatıp yeniden aç. Sohbette \"beni tanıyor musun?\" diye sorarak dene.",
    claudeMissing: "Bu bilgisayarda Claude Desktop bulunamadı. Kuruluysa bir kez açıp tekrar dene.",
    configUnreadable: "Claude ayar dosyası okunamadı; elle düzeltmek gerekiyor:",
    connectDone: "Bağlandı ✓ Şimdi Claude Desktop'ı yeniden başlat.",
    otherAis: "ChatGPT ve Gemini",
    otherAisSub: "Bu ikisi henüz dışarıdan canlı bağlantı kabul etmiyor. Çözüm: kısa sürümü kopyala, bir kez yapıştır.",
    chatgptSteps: ["Profil sekmesinden kısa sürümü kopyala.", "ChatGPT → Ayarlar → Kişiselleştirme → \"Özel talimatlar\" alanını aç.", "\"ChatGPT'nin senin hakkında bilmesini istediklerin\" kutusuna yapıştır, kaydet."],
    geminiSteps: ["Profil sekmesinden kısa sürümü kopyala.", "Gemini → Ayarlar → \"Kayıtlı bilgiler\" (Saved info) bölümünü aç.", "Yapıştır, kaydet."],
    claudeCode: "Claude Code kullanıyorsan",
    claudeCodeCmd: "Terminalde şunu çalıştır:",
    dataWhere: (p) => `Bütün verin şurada: ${p} — silersen her şey silinir, hiçbir yere gönderilmez.`,
    langName: "Türkçe"
  },
  en: {
    appName: "Beni Tanı",
    tagline: "Make your AI know you. Everything stays on this computer.",
    pickLang: "Dil seç / Choose language",
    start: "Start",
    wizardTitle: "Let's meet",
    wizardSub: "Answers are saved only on this computer. Skip anything you like.",
    back: "Back",
    next: "Next",
    skip: "Skip",
    finish: "Finish",
    qOf: (i, n) => `Question ${i} / ${n}`,
    tabs: { profile: "Profile", notebook: "Notebook", candidates: "Suggestions", connect: "Connect" },
    profileTitle: "Your profile",
    profileSub: "Generated from your answers. When your AI reads this, it knows you.",
    copyFull: "Copy full text",
    copyShort: "Copy short version",
    copied: "Copied ✓",
    editAnswers: "Edit my answers",
    emptyProfile: "No profile yet. Start with the onboarding questions.",
    startWizard: "Start the questions",
    shortInfo: (n) => `Short version is ${n} characters — fits ChatGPT and Gemini personalization fields.`,
    notebookTitle: "Your notebook",
    notebookSub: "Rules you keep repeating to your AI. They become part of your profile.",
    notebookPlaceholder: "E.g.: Don't use emoji in answers.",
    add: "Add",
    delete: "Delete",
    sourceUser: "added by you",
    sourceAi: "suggested by AI, approved by you",
    candidatesTitle: "AI suggestions",
    candidatesSub: "A connected AI records lessons here. Nothing enters your profile until you approve it.",
    candidatesEmpty: "No suggestions yet. After connecting Claude, corrections you make in chats will pile up here.",
    evidence: (n) => `${n} evidence`,
    ready: "ready for review",
    approve: "Add to profile",
    reject: "Delete",
    connectTitle: "Connect your AI",
    claudeDesktop: "Claude Desktop",
    connected: "Connected",
    notConnected: "Not connected",
    connect: "Connect",
    disconnect: "Disconnect",
    restartNote: "After connecting, quit and reopen Claude Desktop. Try asking \"do you know me?\" in a chat.",
    claudeMissing: "Claude Desktop was not found on this computer. If it is installed, open it once and try again.",
    configUnreadable: "Claude's config file could not be read; it needs a manual fix:",
    connectDone: "Connected ✓ Now restart Claude Desktop.",
    otherAis: "ChatGPT and Gemini",
    otherAisSub: "These don't accept a live local connection yet. The fix: copy the short version, paste it once.",
    chatgptSteps: ["Copy the short version from the Profile tab.", "ChatGPT → Settings → Personalization → open \"Custom instructions\".", "Paste into \"What would you like ChatGPT to know about you\", save."],
    geminiSteps: ["Copy the short version from the Profile tab.", "Gemini → Settings → open \"Saved info\".", "Paste, save."],
    claudeCode: "If you use Claude Code",
    claudeCodeCmd: "Run this in a terminal:",
    dataWhere: (p) => `All your data lives at: ${p} — delete it and everything is gone; nothing is ever sent anywhere.`,
    langName: "English"
  }
};

let state = null;
let lang = "tr";
let t = UI.tr;
let tab = "profile";
let wizard = null; // {answers, index} — sihirbaz açıkken

const app = document.getElementById("app");

async function api(path, body) {
  const res = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  return res.json();
}

async function refresh() {
  state = await api("/api/state");
  lang = state.settings.lang || "tr";
  t = UI[lang];
  render();
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "onclick") node.addEventListener("click", v);
    else if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const child of [].concat(children)) {
    if (child) node.append(child);
  }
  return node;
}

function render() {
  app.replaceChildren();
  if (!state.settings.lang) return renderLangPick();
  if (wizard) return renderWizard();
  if (!state.settings.onboarded) return renderWelcome();
  renderPanel();
}

/* --- İlk açılış --- */

function renderLangPick() {
  app.append(
    el("div", { class: "card center" }, [
      el("h1", { text: "Beni Tanı" }),
      el("p", { class: "sub", text: UI.tr.tagline }),
      el("p", { class: "sub", text: UI.en.tagline }),
      el("div", { class: "actions", style: "justify-content:center" }, [
        el("button", {
          text: "Türkçe",
          onclick: async () => {
            await api("/api/settings", { lang: "tr" });
            refresh();
          }
        }),
        el("button", {
          text: "English",
          class: "secondary",
          onclick: async () => {
            await api("/api/settings", { lang: "en" });
            refresh();
          }
        })
      ])
    ])
  );
}

function renderWelcome() {
  app.append(
    el("div", { class: "card center" }, [
      el("h1", { text: t.appName }),
      el("p", { class: "sub", text: t.tagline }),
      el("button", { text: t.startWizard, onclick: startWizard })
    ]),
    langSwitch()
  );
}

function langSwitch() {
  const other = lang === "tr" ? "en" : "tr";
  return el("div", { class: "center spaced" }, [
    el("button", {
      class: "tiny secondary",
      text: UI[other].langName,
      onclick: async () => {
        await api("/api/settings", { lang: other });
        refresh();
      }
    })
  ]);
}

/* --- Sihirbaz --- */

function startWizard() {
  wizard = { answers: { ...state.answers }, index: 0 };
  render();
}

function renderWizard() {
  const questions = state.questions;
  const q = questions[wizard.index];
  const label = q.label[lang] || q.label.en;
  const hint = q.hint ? q.hint[lang] || q.hint.en : "";
  const body = el("div", {});

  if (q.type === "text") {
    body.append(
      el("input", {
        type: "text",
        id: "answer",
        value: wizard.answers[q.id] || ""
      })
    );
  } else if (q.type === "textarea") {
    const ta = el("textarea", { id: "answer" });
    ta.value = wizard.answers[q.id] || "";
    body.append(ta);
  } else if (q.type === "choice" || q.type === "multi") {
    const current = q.type === "multi" ? wizard.answers[q.id] || [] : [wizard.answers[q.id]];
    for (const opt of q.options) {
      const input = el("input", {
        type: q.type === "multi" ? "checkbox" : "radio",
        name: "answer",
        value: opt.id
      });
      input.checked = current.includes(opt.id);
      body.append(el("label", { class: "option" }, [input, el("span", { text: opt[lang] || opt.en })]));
    }
  }

  const save = () => {
    if (q.type === "text" || q.type === "textarea") {
      wizard.answers[q.id] = document.getElementById("answer").value;
    } else if (q.type === "choice") {
      const checked = document.querySelector("input[name=answer]:checked");
      if (checked) wizard.answers[q.id] = checked.value;
    } else {
      wizard.answers[q.id] = [...document.querySelectorAll("input[name=answer]:checked")].map((i) => i.value);
    }
  };

  const go = async (delta) => {
    save();
    const next = wizard.index + delta;
    if (next < 0) return;
    if (next >= questions.length) {
      state = await api("/api/answers", { answers: wizard.answers });
      wizard = null;
      tab = "profile";
      return render();
    }
    wizard.index = next;
    render();
  };

  const last = wizard.index === questions.length - 1;
  app.append(
    el("div", { class: "card" }, [
      el("p", { class: "progress", text: t.qOf(wizard.index + 1, questions.length) }),
      el("h2", { text: label }),
      body,
      hint ? el("p", { class: "hint", text: hint }) : null,
      el("div", { class: "wizard-nav" }, [
        el("button", {
          class: "secondary",
          text: t.back,
          onclick: () => go(-1),
          ...(wizard.index === 0 && { disabled: "" })
        }),
        el("div", { class: "actions" }, [
          el("button", { class: "secondary", text: last ? t.finish : t.skip, onclick: () => go(1) }),
          el("button", { text: last ? t.finish : t.next, onclick: () => go(1) })
        ])
      ])
    ])
  );
}

/* --- Panel --- */

function renderPanel() {
  const header = el("div", {}, [
    el("h1", { text: t.appName }),
    el("p", { class: "sub", text: t.tagline })
  ]);
  const tabs = el("div", { class: "tabs" });
  for (const key of ["profile", "notebook", "candidates", "connect"]) {
    const count = key === "candidates" ? state.candidates.length : 0;
    tabs.append(
      el("button", {
        class: tab === key ? "active" : "",
        text: t.tabs[key] + (count ? ` (${count})` : ""),
        onclick: () => {
          tab = key;
          render();
        }
      })
    );
  }
  app.append(header, tabs);
  if (tab === "profile") renderProfileTab();
  if (tab === "notebook") renderNotebookTab();
  if (tab === "candidates") renderCandidatesTab();
  if (tab === "connect") renderConnectTab();
  app.append(el("p", { class: "note spaced", text: t.dataWhere(state.dataDir) }), langSwitch());
}

function copyButton(label, text) {
  const feedback = el("span", { class: "copy-feedback", text: "" });
  const btn = el("button", {
    class: "secondary",
    text: label,
    onclick: async () => {
      await navigator.clipboard.writeText(text);
      feedback.textContent = t.copied;
      setTimeout(() => (feedback.textContent = ""), 2000);
    }
  });
  return el("div", { class: "actions" }, [btn, feedback]);
}

function renderProfileTab() {
  if (!state.profile) {
    app.append(
      el("div", { class: "card center" }, [
        el("p", { class: "sub", text: t.emptyProfile }),
        el("button", { text: t.startWizard, onclick: startWizard })
      ])
    );
    return;
  }
  app.append(
    el("div", { class: "card" }, [
      el("h2", { text: t.profileTitle }),
      el("p", { class: "sub", text: t.profileSub }),
      el("pre", { class: "profile", text: state.profile }),
      copyButton(t.copyFull, state.profile),
      el("p", { class: "note spaced", text: t.shortInfo(state.short.length) }),
      copyButton(t.copyShort, state.short),
      el("div", { class: "actions" }, [
        el("button", { class: "secondary", text: t.editAnswers, onclick: startWizard })
      ])
    ])
  );
}

function renderNotebookTab() {
  const list = el("div", {});
  for (const entry of state.notebook) {
    list.append(
      el("div", { class: "row" }, [
        el("div", { class: "text" }, [
          el("div", { text: entry.text }),
          el("div", { class: "meta", text: entry.source === "ai" ? t.sourceAi : t.sourceUser })
        ]),
        el("button", {
          class: "tiny danger",
          text: t.delete,
          onclick: async () => {
            state = await api("/api/notebook/remove", { id: entry.id });
            render();
          }
        })
      ])
    );
  }
  const input = el("input", { type: "text", placeholder: t.notebookPlaceholder });
  const addRow = el("div", { class: "add-row" }, [
    input,
    el("button", {
      text: t.add,
      onclick: async () => {
        if (!input.value.trim()) return;
        state = await api("/api/notebook", { text: input.value });
        render();
      }
    })
  ]);
  app.append(
    el("div", { class: "card" }, [
      el("h2", { text: t.notebookTitle }),
      el("p", { class: "sub", text: t.notebookSub }),
      list,
      addRow
    ])
  );
}

function renderCandidatesTab() {
  const card = el("div", { class: "card" }, [
    el("h2", { text: t.candidatesTitle }),
    el("p", { class: "sub", text: t.candidatesSub })
  ]);
  if (!state.candidates.length) {
    card.append(el("p", { class: "note", text: t.candidatesEmpty }));
  }
  for (const c of state.candidates) {
    card.append(
      el("div", { class: "row" }, [
        el("div", { class: "text" }, [
          el("div", {}, [
            document.createTextNode(c.text),
            c.ready ? el("span", { class: "badge", text: t.ready }) : null
          ]),
          el("div", { class: "meta", text: t.evidence(c.count) })
        ]),
        el("div", { class: "actions" }, [
          el("button", {
            class: "tiny",
            text: t.approve,
            onclick: async () => {
              state = await api("/api/candidates/approve", { id: c.id });
              render();
            }
          }),
          el("button", {
            class: "tiny danger",
            text: t.reject,
            onclick: async () => {
              state = await api("/api/candidates/remove", { id: c.id });
              render();
            }
          })
        ])
      ])
    );
  }
  app.append(card);
}

function renderConnectTab() {
  const claude = state.claude;
  const claudeCard = el("div", { class: "card" }, [
    el("h2", {}, [
      el("span", { class: `status-dot ${claude.connected ? "ok" : "off"}` }),
      document.createTextNode(t.claudeDesktop)
    ]),
    el("p", {
      class: "sub",
      text: claude.connected ? t.connected : claude.installed ? t.notConnected : t.claudeMissing
    })
  ]);
  const message = el("p", { class: "note" });
  if (claude.unreadable) {
    message.textContent = `${t.configUnreadable} ${claude.path}`;
  }
  claudeCard.append(message);
  const actions = el("div", { class: "actions" });
  if (claude.connected) {
    actions.append(
      el("button", {
        class: "danger",
        text: t.disconnect,
        onclick: async () => {
          await api("/api/claude/disconnect", {});
          refresh();
        }
      })
    );
  } else if (claude.installed && !claude.unreadable) {
    actions.append(
      el("button", {
        text: t.connect,
        onclick: async () => {
          const r = await api("/api/claude/connect", {});
          if (r.result?.ok) message.textContent = t.connectDone;
          state.claude = r.claude;
          render();
          if (r.result?.ok) {
            document.querySelectorAll(".note")[0].textContent = t.connectDone;
          }
        }
      })
    );
  }
  claudeCard.append(actions, el("p", { class: "note spaced", text: t.restartNote }));

  const otherCard = el("div", { class: "card" }, [
    el("h2", { text: t.otherAis }),
    el("p", { class: "sub", text: t.otherAisSub }),
    el("h2", { text: "ChatGPT", style: "font-size:1rem" }),
    el("ol", { class: "steps" }, t.chatgptSteps.map((s) => el("li", { text: s }))),
    el("h2", { text: "Gemini", style: "font-size:1rem;margin-top:14px" }),
    el("ol", { class: "steps" }, t.geminiSteps.map((s) => el("li", { text: s })))
  ]);

  app.append(claudeCard, otherCard);
}

refresh();
