/**
 * CyberSmart AI Tutor — app.js
 * Main application logic for all pages.
 */

/* ============================================================
   GLOBAL: Language Toggle (English ↔ Hausa)
   ============================================================ */
const translations = {
  en: {
    /* ── Nav ── */
    navHome: 'Home', navChat: 'AI Tutor', navQuiz: 'Quiz',
    navLearn: 'Learn', navScore: 'My Score', navReport: 'Report Scam', navAbout: 'About',
    langBtn: '🇳🇬 Hausa',

    /* ── Homepage hero ── */
    heroTitle: 'Stay Safe in the <span class="highlight">Digital World</span>',
    heroSub: 'Free cybersecurity education powered by AI — built for Nigerian communities. Learn to spot scams, protect your money, and stay secure online.',
    startLearning: 'Start Learning', tryTutor: 'Try AI Tutor',

    /* ── Section labels ── */
    featuresTitle: 'Everything You Need to Stay Cyber Safe',
    featuresSubtitle: 'Six powerful tools to build your digital security skills — no prior experience needed.',
    whyTitle: 'Cyber Threats Are Real in Nigeria',
    whySub: 'Over ₦2.8 billion was lost to cybercrime in Nigeria in 2023. Most attacks could be prevented with the right knowledge.',
    tipsTitle: 'Immediate Steps to Protect Yourself',
    ctaTitle: 'Ready to Become Cyber Smart?',
    ctaSub: 'Start with a free quiz and see how you score!',

    /* ── Feature cards ── */
    fc1Title: 'AI Chat Tutor', fc1Desc: 'Ask any cybersecurity question and get instant expert answers in plain language.',
    fc2Title: 'Scam Detection Quiz', fc2Desc: 'Test your ability to spot phishing emails, SMS scams, and fake job ads.',
    fc3Title: 'Cyber Safety Score', fc3Desc: 'Answer 6 questions and get a personalised risk assessment with an action plan.',
    fc4Title: 'Learning Modules', fc4Desc: 'Structured lessons from beginner to advanced — covering all major cyber threats.',
    fc5Title: 'Report a Scam', fc5Desc: 'Encountered fraud? Report it here to warn your community and track incidents.',
    fc6Title: 'Hausa Language Support', fc6Desc: 'Toggle UI to Hausa to make cybersecurity accessible to more Nigerians.',
    fcArrow: 'Start Now →',

    /* ── Chat page ── */
    chatQuickTopics: 'Quick Topics',
    chatResources: 'Resources',
    chatGoQuiz: 'Take the quiz →', chatGoLearn: 'Learning modules →', chatGoReport: 'Report a scam →',
    qpPhishing: 'What is phishing?', qpPassword: 'Strong password tips', qpOtp: 'OTP safety',
    qpBank: 'Bank account safety', qpWifi: 'Public WiFi risks', qpFake: 'Spotting fake sites',
    qpScammed: 'I think I was scammed', qpMalware: 'Malware protection', qpSocial: 'Social media safety',
    chatModeLabel: 'Mode:', modeBuiltin: 'Built-in Tutor',
    chatModeBuiltin: '🤖 Built-in AI tutor active',
    chatPlaceholder: 'Ask about phishing, scams, passwords, banking safety…',
    chatKeyHint: 'Enter to send · Shift+Enter for newline',

    /* ── API key panel ── */
    apiPanelTitle: 'OpenAI API Key',
    chkFormat: 'Starts with sk- (valid format)',
    chkLength: 'Length ≥ 40 chars (looks correct)',
    chkStored: 'Session-only storage (never on disk)',
    chkHttps: 'Encrypted channel (HTTPS/localhost)',
    modelLabel: 'AI Model',
    keyBtnSave: '✓ Save', keyBtnTest: '⚡ Test', keyBtnClear: '🗑 Clear',
    apiSecureNote: 'Key is XOR-encrypted in sessionStorage — never sent to our servers, only directly to OpenAI.',
    apiModeBuiltin: 'Using built-in tutor',

    /* ── Quiz page ── */
    quizTitle: 'Can You Spot a Scam?',
    quizSub: 'Test your ability to identify phishing, fraud, and cyber attacks using real Nigerian scenarios.',
    quizQuestion: 'Question', quizOf: 'of', quizScore: 'Score',
    quizNext: 'Next Question →', quizResults: 'See Results 🎯',
    quizRetry: '🔄 Try Again', quizGoLearn: '📚 Go to Learn',

    /* ── Score page ── */
    scoreTitle: 'Your Cyber Safety Score',
    scoreSub: 'Answer 6 questions about your current digital habits and get a personalised security risk level.',
    scoreSelect: 'Select the answer that best describes you',
    scoreRetake: '🔄 Retake Assessment',

    /* ── Learn page ── */
    learnSidebarBeginner: 'Beginner', learnSidebarInter: 'Intermediate', learnSidebarAdv: 'Advanced',
    learnProgressNote: '📊 Your progress is saved automatically.',
    learnTestBtn: 'Test Your Knowledge →',

    /* ── Report page ── */
    reportTitle: 'Help Protect Your Community',
    reportSub: 'Encountered a scam or fraud? Report it here. Your report helps warn others.',
    reportNameLabel: 'Your Name', reportPhoneLabel: 'Phone Number',
    reportTypeLabel: 'Type of Scam', reportDescLabel: 'What Happened?',
    reportContactLabel: "Scammer's Contact Info (if known)",
    reportSubmit: '🚨 Submit Report',
    reportSuccess: '✅ Report submitted. Thank you for helping protect your community!',
    recentReports: 'Recent Reports (This Device)',

    /* ── About page ── */
    aboutTitle: 'Building a Safer Digital Nigeria',
    aboutSub: 'Electronics & Telecomms Engineer · Cybersecurity Educator · ABU Zaria',
    aboutBioLabel: 'About Me', aboutExpLabel: 'Professional Experience',
    aboutEduLabel: 'Education & Training', aboutCertLabel: 'Certifications',
    aboutSkillsLabel: 'Technical Skills', aboutMissionLabel: 'My Mission',
    aboutContactLabel: 'Get in Touch',

    /* ── Footer ── */
    footerTagline: 'Free cybersecurity education for Nigerian communities.',
    footerBuilt: 'Built for 3MTT Tech Showcase · 2024',
  },

  ha: {
    /* ── Nav ── */
    navHome: 'Gida', navChat: 'AI Malami', navQuiz: 'Jarrabawa',
    navLearn: 'Koyo', navScore: 'Maki Na', navReport: 'Rahoton Zamba', navAbout: 'Game da Ni',
    langBtn: '🇬🇧 English',

    /* ── Homepage hero ── */
    heroTitle: 'Kasance Lafiya a Duniyar <span class="highlight">Yanar Gizo</span>',
    heroSub: 'Ilimin tsaro na kan layi kyauta tare da AI — An gina don al\'ummomin Najeriya. Koyi gane zamba, kare kuɗinka, kuma kasance aminci kan layi.',
    startLearning: 'Fara Koyo', tryTutor: 'Gwada AI Malami',

    /* ── Section labels ── */
    featuresTitle: 'Duk Abin da Kuke Bukata don Kasancewa Aminci akan Yanar Gizo',
    featuresSubtitle: 'Kayan aiki guda shida masu ƙarfi don gina ƙwarewar tsaron dijital ku — babu buƙatar ƙwarewa ta baya.',
    whyTitle: 'Barazanar Yanar Gizo Na Gaske a Najeriya',
    whySub: 'An rasa sama da ₦2.8 biliyan ga aikata laifuffuka ta hanyar yanar gizo a Najeriya a shekara ta 2023. Ana iya hana mafi yawan hare-hare da ilimi mai dacewa.',
    tipsTitle: 'Matakai na Gaggawa don Kare Kanka',
    ctaTitle: 'Shirye ka Zama Mai Basira kan Yanar Gizo?',
    ctaSub: 'Fara da jarrabawa kyauta kuma duba yadda ka ci nasara!',

    /* ── Feature cards ── */
    fc1Title: 'AI Malami ta Hira', fc1Desc: 'Tambayi duk wata tambaya ta tsaro ka samu amsa a harshe mai sauki.',
    fc2Title: 'Jarrabawa ta Gano Zamba', fc2Desc: 'Gwada ikon ka na gano imeloci na phishing, zamba ta SMS, da tayin ayyukan karya.',
    fc3Title: 'Maki na Tsaro ta Yanar Gizo', fc3Desc: 'Amsa tambayoyi 6 ka samu kimanta haɗarin ka ta sirri.',
    fc4Title: 'Sassan Koyo', fc4Desc: 'Darussa daga farkon koyo zuwa ci gaba — mai ɗaukar duk manyan barazanar yanar gizo.',
    fc5Title: 'Rahoton Zamba', fc5Desc: 'Ka haɗu da zamba? Rahoton ta anan don gargaɗar al\'umma ka.',
    fc6Title: 'Goyon Bayan Harshen Hausa', fc6Desc: 'Canja yaren Hausa don sanya ilimin tsaro ya kasance mai samun dama ga Nijeriyawa.',
    fcArrow: 'Fara Yanzu →',

    /* ── Chat page ── */
    chatQuickTopics: 'Batutuwa na Gaggawa',
    chatResources: 'Albarkatun Koyo',
    chatGoQuiz: 'Yi jarrabawar →', chatGoLearn: 'Sassan koyo →', chatGoReport: 'Rahoton zamba →',
    qpPhishing: 'Menene phishing?', qpPassword: 'Shawarwarin kalmar sirri', qpOtp: 'Amincin OTP',
    qpBank: 'Amincin asusun banki', qpWifi: 'Haɗarin WiFi na jama\'a', qpFake: 'Gano shafuka na karya',
    qpScammed: 'Na tsamman an zame ni', qpMalware: 'Kare daga malware', qpSocial: 'Amincin kafofin sada zumunta',
    chatModeLabel: 'Yanayin:', modeBuiltin: 'Malami Na Cikin Gida',
    chatModeBuiltin: '🤖 Malamin AI na cikin gida yana aiki',
    chatPlaceholder: 'Tambayi game da phishing, zamba, kalmar sirri, amincin banki…',
    chatKeyHint: 'Danna Enter don aika · Shift+Enter don layi sabo',

    /* ── API key panel ── */
    apiPanelTitle: 'Maɓallin API na OpenAI',
    chkFormat: 'Yana farawa da sk- (tsarin daidai)',
    chkLength: 'Tsawon haruffa ≥ 40 (ya bayyana daidai)',
    chkStored: 'Ajiya ta zaman kawai (ba a faifai ba)',
    chkHttps: 'Tashar da aka ɓoye (HTTPS/localhost)',
    modelLabel: 'Samfurin AI',
    keyBtnSave: '✓ Ajiye', keyBtnTest: '⚡ Gwada', keyBtnClear: '🗑 Share',
    apiSecureNote: 'An ɓoye maɓalli a sessionStorage — ba a aika zuwa sabobin mu ba, kai tsaye zuwa OpenAI kawai.',
    apiModeBuiltin: 'Ana amfani da malami na cikin gida',

    /* ── Quiz page ── */
    quizTitle: 'Shin Zaka Iya Gano Zamba?',
    quizSub: 'Gwada ikon ka na gano phishing, zamba, da hare-haren yanar gizo ta amfani da yanayin Najeriya.',
    quizQuestion: 'Tambaya', quizOf: 'daga', quizScore: 'Maki',
    quizNext: 'Tambaya ta Gaba →', quizResults: 'Duba Sakamakon 🎯',
    quizRetry: '🔄 Sake Gwadawa', quizGoLearn: '📚 Je Koyo',

    /* ── Score page ── */
    scoreTitle: 'Maki na Tsaro ta Yanar Gizo',
    scoreSub: 'Amsa tambayoyi 6 game da al\'adunka na dijital ka samu matakin haɗarin ka na sirri.',
    scoreSelect: 'Zaɓi amsar da ta fi bayyana halinki',
    scoreRetake: '🔄 Maimaita Kimanta',

    /* ── Learn page ── */
    learnSidebarBeginner: 'Mafari', learnSidebarInter: 'Matsakaici', learnSidebarAdv: 'Ci Gaba',
    learnProgressNote: '📊 Ana adana ci gaban ka kai tsaye.',
    learnTestBtn: 'Gwada Iliminka →',

    /* ── Report page ── */
    reportTitle: 'Taimaka wajen Kare Al\'ummar Ka',
    reportSub: 'Ka haɗu da zamba ko yaudara? Rahoton ta anan. Rahoton ka zai taimaka wajen gargaɗar wasu.',
    reportNameLabel: 'Sunanka', reportPhoneLabel: 'Lambar Waya',
    reportTypeLabel: 'Nau\'in Zamba', reportDescLabel: 'Me Ya Faru?',
    reportContactLabel: 'Bayanin Tuntuɓar Mai Zamba (idan an sani)',
    reportSubmit: '🚨 Aika Rahoto',
    reportSuccess: '✅ An aika rahoto. Na gode da taimaka wajen kare al\'ummar ka!',
    recentReports: 'Rahotoci na Kwanan Nan (Wannan Na\'ura)',

    /* ── About page ── */
    aboutTitle: 'Gina Najeriya Mafi Aminci ta Dijital',
    aboutSub: 'Injiniyan Lantarki da Sadarwa · Malamin Tsaro ta Yanar Gizo · ABU Zariya',
    aboutBioLabel: 'Game da Ni', aboutExpLabel: 'Ƙwarewa ta Sana\'a',
    aboutEduLabel: 'Ilimi da Horarwa', aboutCertLabel: 'Takaddun Shaida',
    aboutSkillsLabel: 'Ƙwarewar Fasaha', aboutMissionLabel: 'Manufata',
    aboutContactLabel: 'Tuntuɓa Ni',

    /* ── Footer ── */
    footerTagline: 'Ilimin tsaro kyauta don al\'ummomin Najeriya.',
    footerBuilt: 'An gina don 3MTT Tech Showcase · 2024',
  }
};

let currentLang = localStorage.getItem('csat_lang') || 'en';

/**
 * applyLanguage — full-page i18n engine.
 * Every element with data-i18n="key" gets translated.
 * Placeholders, innerHTML-safe keys, and nav data-nav attrs all handled.
 */
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('csat_lang', lang);
  document.documentElement.lang = lang === 'ha' ? 'ha' : 'en';
  document.body.classList.toggle('hausa-mode', lang === 'ha');

  const t = translations[lang];
  const isHa = lang === 'ha';

  /* 1 — data-i18n attributes (covers ALL pages automatically) */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      // Use innerHTML for keys that contain HTML tags
      if (key === 'heroTitle') { el.innerHTML = t[key]; }
      else { el.textContent = t[key]; }
    }
  });

  /* 2 — data-i18n-placeholder (textarea / input placeholders) */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });

  /* 3 — Lang toggle buttons */
  document.querySelectorAll('.lang-toggle').forEach(btn => btn.textContent = t.langBtn);

  /* 4 — Nav links (data-nav) */
  const navMap = {
    'nav-home': t.navHome, 'nav-chat': t.navChat, 'nav-quiz': t.navQuiz,
    'nav-learn': t.navLearn, 'nav-score': t.navScore,
    'nav-report': t.navReport, 'nav-contact': t.navAbout
  };
  Object.entries(navMap).forEach(([id, text]) => {
    document.querySelectorAll(`[data-nav="${id}"]`).forEach(el => el.textContent = text);
  });

  /* 5 — Homepage-specific elements */
  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) heroTitle.innerHTML = t.heroTitle;
  const heroSub = document.getElementById('hero-sub');
  if (heroSub) heroSub.textContent = t.heroSub;
  const btnStart = document.getElementById('btn-start');
  if (btnStart) btnStart.textContent = t.startLearning;
  const btnTutor = document.getElementById('btn-tutor');
  if (btnTutor) btnTutor.textContent = t.tryTutor;

  /* 6 — Chat page: quick-prompt buttons send Hausa prompts when toggled */
  document.querySelectorAll('.quick-prompt-btn[data-prompt-en]').forEach(btn => {
    const promptKey = isHa ? 'promptHa' : 'promptEn';
    btn.dataset.prompt = isHa
      ? (btn.dataset.promptHa || btn.dataset.promptEn)
      : btn.dataset.promptEn;
  });

  /* 7 — Chat input placeholder */
  const chatInput = document.getElementById('chat-input');
  if (chatInput && t.chatPlaceholder) chatInput.placeholder = t.chatPlaceholder;

  /* 8 — Quiz page dynamic elements */
  const qNextBtn = document.getElementById('next-btn');
  if (qNextBtn) {
    const isLast = qNextBtn.textContent.includes('Result') || qNextBtn.textContent.includes('Sakamakon');
    qNextBtn.textContent = isLast ? t.quizResults : t.quizNext;
  }

  /* 9 — Report form labels */
  const labelMap = {
    'label-name': t.reportNameLabel, 'label-phone': t.reportPhoneLabel,
    'label-type': t.reportTypeLabel, 'label-desc': t.reportDescLabel,
    'label-contact': t.reportContactLabel
  };
  Object.entries(labelMap).forEach(([id, text]) => {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  });

  /* 10 — Report submit button */
  const reportSubmit = document.getElementById('report-submit-btn');
  if (reportSubmit) reportSubmit.textContent = t.reportSubmit;

  /* 11 — Learn sidebar labels */
  const lbMap = {
    'sidebar-beginner': t.learnSidebarBeginner,
    'sidebar-inter':    t.learnSidebarInter,
    'sidebar-adv':      t.learnSidebarAdv,
  };
  Object.entries(lbMap).forEach(([id, text]) => {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  });

  /* 12 — Footer */
  const ftTagline = document.getElementById('footer-tagline');
  if (ftTagline && t.footerTagline) ftTagline.textContent = t.footerTagline;
  const ftBuilt = document.getElementById('footer-built');
  if (ftBuilt && t.footerBuilt) ftBuilt.textContent = t.footerBuilt;

  /* 13 — Toast welcome (only on first apply after DOMContentLoaded) */
  // handled separately below
}

document.querySelectorAll('.lang-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const next = currentLang === 'en' ? 'ha' : 'en';
    applyLanguage(next);
    window._csat_t = translations[next];
    showToast(next === 'ha' ? '🇳🇬 An canza zuwa Hausa!' : '🇬🇧 Switched to English!', 2200);
  });
});

// Apply on load
document.addEventListener('DOMContentLoaded', () => {
  // Expose translations globally so inline scripts can reference them
  window._csat_t = translations[currentLang];
  applyLanguage(currentLang);
  markActiveNav();
  initHamburger();
  showToast('Welcome to CyberSmart! 🛡️', 2500);
});

/* ---- Active nav ---- */
function markActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
}

/* ---- Hamburger menu ---- */
function initHamburger() {
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobile-menu');
  if (!ham || !mob) return;
  ham.addEventListener('click', () => mob.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!ham.contains(e.target) && !mob.contains(e.target)) mob.classList.remove('open');
  });
}

/* ---- Toast ---- */
function showToast(msg, dur = 3000) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.querySelector('.toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), dur);
}

/* ============================================================
   CHAT PAGE — AI Tutor
   ============================================================ */
const RULE_RESPONSES = {
  phishing: [
    "🎣 **Phishing** is when criminals send fake messages pretending to be a bank, company, or friend to steal your info. Red flags: urgency, weird sender address, requests for passwords or OTP codes. NEVER click suspicious links!",
    "Phishing emails often say things like 'Your account will be closed in 24 hours!' — this creates panic. Banks NEVER ask for your full PIN or password via email or SMS. When in doubt, call your bank directly."
  ],
  password: [
    "🔐 A strong password has: at least 12 characters, uppercase + lowercase letters, numbers, and symbols. Use a **passphrase** like `Kano!Rain$2024` — long, memorable, and strong. Never reuse passwords across sites.",
    "Use a password manager (like Bitwarden — it's free!) so you only need to remember ONE master password. Enable Two-Factor Authentication (2FA) everywhere you can."
  ],
  scam: [
    "⚠️ Common Nigerian online scams include: 'You won a prize!', fake job offers, romance scams, BVN collection, and investment doubling schemes. If it sounds too good to be true — it is. Never send money to strangers online.",
    "The 'advance fee' scam (419) promises big rewards if you pay a small fee first. Real opportunities don't ask you to pay to receive money. Report scams to EFCC: efcc.gov.ng"
  ],
  otp: [
    "🔢 OTP (One Time Password) is a temporary code sent to your phone or email for verification. NEVER share your OTP with anyone — not even someone claiming to be from your bank. Banks never ask for OTP over the phone.",
    "Criminals may call pretending to be bank staff and ask for your OTP to 'verify' or 'secure' your account. This is a social engineering attack. Hang up and call your bank's official number."
  ],
  vpn: [
    "🌐 A VPN (Virtual Private Network) encrypts your internet connection, protecting you on public WiFi. Recommended free options: ProtonVPN, Windscribe. Avoid using public WiFi for banking without a VPN.",
  ],
  wifi: [
    "📶 Public WiFi at malls, hotels, and bus parks can be dangerous. Hackers can intercept your data. Tips: use mobile data for banking, use a VPN, avoid typing passwords, and forget the network after use."
  ],
  virus: [
    "🦠 Malware includes viruses, ransomware, and spyware. Protect yourself: install antivirus (Avast Free is good), don't download apps from unknown sources, keep your phone/PC updated, and avoid clicking pop-up ads.",
  ],
  bank: [
    "🏦 To protect your bank account: enable transaction alerts via SMS, use USSD codes instead of public WiFi for banking, set daily transfer limits, and never share your BVN + account details together.",
  ],
  social: [
    "📱 Social media safety: use strong unique passwords, enable 2FA, be careful what personal info you share publicly (address, travel plans), and beware of fake profiles asking for money or 'friendship'.",
  ],
  hello: [
    "👋 Hello! I'm CyberSmart — your AI cybersecurity tutor. I can help you with: phishing, passwords, scams, OTP safety, WiFi security, malware, banking safety, and more. What would you like to learn?",
  ],
  help: [
    "🛡️ I can help you with cybersecurity topics like:\n• Phishing & scam detection\n• Password safety\n• OTP & banking security\n• Safe WiFi practices\n• Malware & viruses\n• Social media safety\n\nJust type your question!"
  ],
  default: [
    "🤔 That's a great question! For the best answer, try asking about: phishing, passwords, scams, OTP, WiFi safety, viruses, or banking security. Or visit our **Learn** page for full modules.",
    "I'm still learning more topics! For now, I can best help with: phishing, scam detection, password safety, OTP codes, banking security, and safe internet habits. Try one of those topics!",
  ]
};

function getRuleBasedResponse(input) {
  const msg = input.toLowerCase();
  if (msg.match(/hello|hi |hey|howdy|good morning|good evening/)) return pick(RULE_RESPONSES.hello);
  if (msg.match(/help|what can you|what do you/)) return pick(RULE_RESPONSES.help);
  if (msg.match(/phish/)) return pick(RULE_RESPONSES.phishing);
  if (msg.match(/password|passphrase/)) return pick(RULE_RESPONSES.password);
  if (msg.match(/scam|fraud|419|advance fee|fake/)) return pick(RULE_RESPONSES.scam);
  if (msg.match(/otp|one.time|verification code/)) return pick(RULE_RESPONSES.otp);
  if (msg.match(/vpn/)) return pick(RULE_RESPONSES.vpn);
  if (msg.match(/wifi|wi.fi|public.network/)) return pick(RULE_RESPONSES.wifi);
  if (msg.match(/virus|malware|ransomware|spyware/)) return pick(RULE_RESPONSES.virus);
  if (msg.match(/bank|transfer|account|bvn|ussd/)) return pick(RULE_RESPONSES.bank);
  if (msg.match(/social|instagram|facebook|twitter|whatsapp/)) return pick(RULE_RESPONSES.social);
  return pick(RULE_RESPONSES.default);
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

/* Markdown-like formatting for chat bubbles */
function formatBotMsg(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n•/g, '<br>•')
    .replace(/\n/g, '<br>');
}

async function callOpenAI(messages, apiKey) {
  const model = (typeof window.__csGetModel === 'function' ? window.__csGetModel() : null)
    || 'gpt-3.5-turbo';
  const isHa = currentLang === 'ha';
  const sysPrompt = isHa
    ? 'Kai ne CyberSmart, malamin tsaro ta yanar gizo mai abokantaka wanda ke taimaka wa Nijeriyawa su kasance aminci akan layi. Ka bayar da shawarwari masu amfani a harshen Hausa mai sauƙi. Ka mai da hankali kan phishing, zamba, kalmar sirri, amincin banki, da karatu ta dijital.'
    : 'You are CyberSmart, a friendly cybersecurity tutor helping Nigerian users stay safe online. Give practical, clear advice in simple English. Focus on phishing, scams, password safety, banking security, and digital literacy. Keep answers concise and actionable.';

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: sysPrompt }, ...messages],
      max_tokens: 400,
      temperature: 0.7
    })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `OpenAI error ${res.status}`);
  }
  const data = await res.json();
  return data.choices[0].message.content;
}

/* Conversation history for OpenAI */
let chatHistory = [];

function initChat() {
  const input    = document.getElementById('chat-input');
  const sendBtn  = document.getElementById('send-btn');
  const messages = document.getElementById('chat-messages');
  if (!input || !messages) return;

  const isHa = () => currentLang === 'ha';

  const welcomeEn = "👋 Hi! I'm **CyberSmart AI Tutor**. I'm here to help you stay safe online.\n\nAsk me about phishing, scams, passwords, OTP safety, banking, WiFi, or anything cybersecurity-related!";
  const welcomeHa = "👋 Sannu! Ni ne **CyberSmart AI Malami**. Ina nan don taimaka maka ka kasance aminci akan layi.\n\nTambayi ni game da phishing, zamba, kalmar sirri, amincin OTP, banki, WiFi, ko kowane abu da ya shafi tsaro ta yanar gizo!";

  appendBotMessage(isHa() ? welcomeHa : welcomeEn);

  async function handleSend() {
    const text = input.value.trim();
    if (!text) return;

    /* Rate limit check */
    if (typeof window.__csOverLimit === 'function' && window.__csOverLimit()) {
      appendBotMessage(isHa()
        ? '⚠️ **Iyakar zaman ta cika.** An aika saƙonni 50 a wannan zama. Don farawa sake, ƙara shafin.'
        : '⚠️ **Session limit reached** (50 messages). Please refresh the page to start a new session.');
      return;
    }

    appendUserMessage(text);
    input.value = '';
    input.style.height = 'auto';
    sendBtn.disabled = true;
    showTyping();

    /* Get key from secure manager */
    const apiKey = (typeof window.__csGetKey === 'function') ? window.__csGetKey() : '';
    chatHistory.push({ role: 'user', content: text });

    if (typeof window.__csBumpCount === 'function') window.__csBumpCount();

    if (apiKey) {
      try {
        const reply = await callOpenAI(chatHistory, apiKey);
        hideTyping();
        appendBotMessage(reply);
        chatHistory.push({ role: 'assistant', content: reply });
      } catch (err) {
        hideTyping();
        const fallback = getRuleBasedResponse(text);
        const errNote = isHa()
          ? `\n\n*(Kuskuren OpenAI: ${err.message} — ana amfani da malami na cikin gida)*`
          : `\n\n*(OpenAI error: ${err.message} — using built-in tutor)*`;
        appendBotMessage(fallback + errNote);
        chatHistory.push({ role: 'assistant', content: fallback });
      }
    } else {
      /* Built-in rule-based with realistic delay */
      setTimeout(() => {
        hideTyping();
        const reply = getRuleBasedResponse(text);
        appendBotMessage(reply);
        chatHistory.push({ role: 'assistant', content: reply });
        sendBtn.disabled = false;
      }, 650 + Math.random() * 450);
      return; // sendBtn re-enabled inside timeout
    }
    sendBtn.disabled = false;
  }

  sendBtn.addEventListener('click', handleSend);

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  });

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });

  /* Quick prompts — uses data-prompt set by applyLanguage */
  document.querySelectorAll('.quick-prompt-btn[data-prompt-en]').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.dataset.prompt || btn.dataset.promptEn;
      input.focus();
    });
  });
}

function appendUserMessage(text) {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-message user';
  div.innerHTML = `
    <div class="msg-avatar user-avatar">👤</div>
    <div class="msg-bubble">${escapeHtml(text)}</div>`;
  container.appendChild(div);
  scrollChat();
}

function appendBotMessage(text) {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-message bot';
  div.innerHTML = `
    <div class="msg-avatar bot-avatar">CS</div>
    <div class="msg-bubble">${formatBotMsg(text)}</div>`;
  container.appendChild(div);
  scrollChat();
}

function showTyping() {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.id = 'typing-indicator';
  div.className = 'chat-message bot';
  div.innerHTML = `
    <div class="msg-avatar bot-avatar">CS</div>
    <div class="msg-bubble">
      <div class="typing-indicator"><span></span><span></span><span></span></div>
    </div>`;
  container.appendChild(div);
  scrollChat();
}

function hideTyping() {
  document.getElementById('typing-indicator')?.remove();
}

function scrollChat() {
  const c = document.getElementById('chat-messages');
  if (c) c.scrollTop = c.scrollHeight;
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ============================================================
   QUIZ PAGE
   ============================================================ */
const QUIZ_QUESTIONS = [
  {
    type: 'phishing',
    question: 'You receive this email. What should you do?',
    scenario: 'From: security-alert@gtb-nigeria-verify.com\nSubject: ⚠️ URGENT: Your GTBank account will be suspended!\n\n"Dear Valued Customer, Your account has been flagged for suspicious activity. Click HERE immediately to verify your details and avoid suspension. You have 24 HOURS."',
    options: ['A. Click the link and verify your details right away', 'B. Forward it to friends to warn them', 'C. Delete it — it\'s a phishing email', 'D. Reply asking for more information'],
    answer: 2,
    explanation: '<strong>This is phishing!</strong> Red flags: unofficial domain (gtb-nigeria-verify.com is NOT gtbank.com), extreme urgency ("24 hours"), pressure to click a link. Real banks NEVER ask you to verify account details by clicking email links. Always go directly to your bank\'s official website or app.'
  },
  {
    type: 'scam',
    question: 'A stranger messages you on WhatsApp:',
    scenario: '"Hello dear, I am a British surgeon working in Syria. I have $5.8 million I need to move out urgently. I need a trustworthy person to receive it. I will give you 30% — that\'s $1.74 million! I only need you to pay a $200 transfer fee first."',
    options: ['A. Pay the $200 — $1.74 million is worth it!', 'B. Ask for more information and proof', 'C. This is a classic advance-fee (419) scam — ignore and block', 'D. Report to police but consider paying'],
    answer: 2,
    explanation: '<strong>Classic 419 advance-fee scam!</strong> The formula is always the same: huge promised reward + small "fee" to unlock it. No matter how convincing the story, the fee is all they want. You will never see any "millions." Block, ignore, and never pay. Report to EFCC at efcc.gov.ng.'
  },
  {
    type: 'password',
    question: 'Which of these is the STRONGEST password?',
    scenario: 'You need to create a new password for your bank app. Choose the most secure option:',
    options: ['A. john1990 (your name and birth year)', 'B. Password123! (common pattern)', 'C. Abuja!Suya$Rain2024#Kano (long passphrase)', 'D. 123456789 (easy to remember)'],
    answer: 2,
    explanation: '<strong>Passphrases win every time!</strong> "Abuja!Suya$Rain2024#Kano" is 27 characters with mixed types — it would take computers billions of years to crack. Short passwords, names, and common patterns like "Password123!" are among the most hacked. Longer = Stronger. Use a passphrase!'
  },
  {
    type: 'phishing',
    question: 'You get this SMS:',
    scenario: 'FROM: ZENITH-BANK\n"ALERT: Your Zenith Bank account has been DEBITED ₦150,000 by unknown device. To REVERSE this, call 08012345678 immediately and provide your ATM card number, PIN and OTP."',
    options: ['A. Call the number immediately to reverse the charge', 'B. Provide the details — your money might be at risk!', 'C. This is a scam — banks NEVER ask for PIN or OTP to reverse transactions', 'D. Only share your card number, not the PIN'],
    answer: 2,
    explanation: '<strong>Smishing (SMS Phishing) attack!</strong> Key red flags: asking for ATM PIN + OTP (banks NEVER do this), urgency/panic tactics, unknown number. If you\'re worried about your account, hang up and call the official number on the BACK of your bank card, or visit the bank\'s official website.'
  },
  {
    type: 'general',
    question: 'You\'re at a cafe using their free WiFi to transfer money. What\'s the risk?',
    scenario: 'The cafe has free WiFi called "CafeMax_Free". It has no password. You need to urgently send ₦50,000 to your family. Should you use this connection?',
    options: ['A. Yes, it\'s fine — the bank app is secure anyway', 'B. Yes, but only if no one is watching your screen', 'C. No — use your mobile data or a VPN for banking', 'D. Ask the cafe owner to secure the WiFi first'],
    answer: 2,
    explanation: '<strong>Never use unsecured public WiFi for banking!</strong> Hackers on the same network can intercept your data using a "man-in-the-middle" attack — even through some apps. Always use your mobile data (4G/5G) or a VPN for any financial transactions. Your few MB of data are worth your ₦50,000!'
  },
  {
    type: 'scam',
    question: 'A job ad on Facebook says:',
    scenario: '"WORK FROM HOME — Earn ₦50,000/day! No experience needed. Just register on our platform by paying ₦3,000 activation fee. Hundreds already earning! 100% Guaranteed. Limited slots — ACT NOW!"',
    options: ['A. Register quickly before slots fill up', 'B. Ask friends if they\'ve used it', 'C. It\'s a job scam — legitimate jobs don\'t require you to pay to work', 'D. Pay but use a fake name for safety'],
    answer: 2,
    explanation: '<strong>Employment/activation fee scam!</strong> Warning signs: "no experience needed" + unrealistically high pay (₦50K/day), artificial urgency, and the biggest red flag — asking YOU to pay THEM for a job. Real employers pay you; you never pay them. Report such ads to Facebook and EFCC.'
  },
  {
    type: 'password',
    question: 'Your friend says "I use the same password for everything — it\'s complex so it\'s fine." What\'s the risk?',
    scenario: 'Your friend has one very strong password: "Tr0ub4dor&3!" and uses it for email, banking, social media, shopping sites, and everything else.',
    options: ['A. No risk — the password is strong enough', 'B. Small risk — only if a big site gets hacked', 'C. High risk — if ONE site is breached, ALL accounts are compromised', 'D. Medium risk — change it every 10 years'],
    answer: 2,
    explanation: '<strong>Password reuse is extremely dangerous!</strong> This is called "credential stuffing." When hackers breach one website (which happens constantly), they try the same email+password on banks, email providers, and social media. One breach = all your accounts exposed. Use a unique password (or passphrase) for every important account, especially banking and email.'
  }
];

let quizState = {
  current: 0,
  score: 0,
  answered: false,
  shuffled: []
};

function initQuiz() {
  const quizEl = document.getElementById('quiz-wrapper');
  if (!quizEl) return;

  // Shuffle questions
  quizState.shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 5);
  renderQuestion();
}

function renderQuestion() {
  const wrapper = document.getElementById('quiz-wrapper');
  const resultEl = document.getElementById('quiz-result');
  if (!wrapper) return;

  if (quizState.current >= quizState.shuffled.length) {
    renderQuizResult(wrapper, resultEl);
    return;
  }

  resultEl && (resultEl.style.display = 'none');
  wrapper.style.display = 'block';

  const q = quizState.shuffled[quizState.current];
  const total = quizState.shuffled.length;
  const pct = (quizState.current / total) * 100;

  // Progress
  document.getElementById('quiz-progress-fill').style.width = pct + '%';
  document.getElementById('quiz-current').textContent = quizState.current + 1;
  document.getElementById('quiz-total').textContent = total;
  document.getElementById('quiz-score-live').textContent = quizState.score;

  const badgeClass = { phishing: 'badge-phishing', safe: 'badge-safe', scam: 'badge-scam', password: 'badge-password', general: 'badge-general' };
  const badgeLabel = { phishing: '🎣 Phishing', safe: '✅ Safe', scam: '⚠️ Scam', password: '🔐 Password', general: '🌐 Security' };

  wrapper.innerHTML = `
    <div class="quiz-card">
      <span class="quiz-type-badge ${badgeClass[q.type] || 'badge-general'}">${badgeLabel[q.type] || '🌐 Security'}</span>
      <h2>${q.question}</h2>
      ${q.scenario ? `<div class="scenario-box">${escapeHtml(q.scenario)}</div>` : ''}
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-index="${i}" onclick="selectAnswer(${i})">
            <span class="opt-letter">${String.fromCharCode(65+i)}</span>
            <span>${escapeHtml(opt.substring(3))}</span>
          </button>`).join('')}
      </div>
      <div class="quiz-explanation" id="quiz-explanation"></div>
    </div>
    <div style="text-align:right">
      <button class="btn btn-primary hidden" id="next-btn" onclick="nextQuestion()">
        ${quizState.current + 1 < quizState.shuffled.length ? 'Next Question →' : 'See Results 🎯'}
      </button>
    </div>`;

  quizState.answered = false;
}

function selectAnswer(idx) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizState.shuffled[quizState.current];
  const buttons = document.querySelectorAll('.quiz-option');
  const expl = document.getElementById('quiz-explanation');
  const nextBtn = document.getElementById('next-btn');

  buttons.forEach(btn => btn.disabled = true);
  buttons[idx].classList.add(idx === q.answer ? 'correct' : 'wrong');
  if (idx !== q.answer) buttons[q.answer].classList.add('correct');

  if (idx === q.answer) {
    quizState.score++;
    expl.innerHTML = `✅ <strong>Correct!</strong> ${q.explanation}`;
  } else {
    expl.innerHTML = `❌ <strong>Incorrect.</strong> ${q.explanation}`;
  }

  expl.classList.add('visible');
  nextBtn.classList.remove('hidden');

  // Save progress
  localStorage.setItem('csat_quiz_score', quizState.score);
  localStorage.setItem('csat_quiz_done', quizState.current + 1);
}

function nextQuestion() {
  quizState.current++;
  renderQuestion();
}

function renderQuizResult(wrapper, resultEl) {
  wrapper.style.display = 'none';
  if (!resultEl) return;
  resultEl.style.display = 'block';

  const total = quizState.shuffled.length;
  const pct = Math.round((quizState.score / total) * 100);
  const grade = pct >= 80 ? { icon: '🏆', label: 'Expert!', color: 'var(--green-light)' }
    : pct >= 60 ? { icon: '👍', label: 'Good Job!', color: 'var(--accent-gold)' }
    : { icon: '📚', label: 'Keep Learning!', color: 'var(--accent-amber)' };

  document.getElementById('quiz-progress-fill').style.width = '100%';

  resultEl.innerHTML = `
    <div class="quiz-result">
      <div class="result-icon">${grade.icon}</div>
      <div class="score-ring" style="--score-pct: ${pct * 3.6}deg">
        <span class="score-num">${pct}%</span>
      </div>
      <h2 style="color:${grade.color}">${grade.label}</h2>
      <p>You scored <strong>${quizState.score} out of ${total}</strong> questions correctly.</p>
      ${pct < 80 ? '<p class="text-muted" style="font-size:0.88rem">Visit the <strong>Learn</strong> page to improve your cyber knowledge!</p>' : ''}
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:24px">
        <button class="btn btn-primary" onclick="restartQuiz()">🔄 Try Again</button>
        <a href="learn.html" class="btn btn-outline">📚 Go to Learn</a>
      </div>
    </div>`;

  localStorage.setItem('csat_quiz_best', Math.max(pct, parseInt(localStorage.getItem('csat_quiz_best') || 0)));
}

function restartQuiz() {
  quizState = { current: 0, score: 0, answered: false, shuffled: [] };
  initQuiz();
}

/* ============================================================
   CYBER SAFETY SCORE
   ============================================================ */
const SCORE_QUESTIONS = [
  {
    q: 'How strong are your passwords?',
    options: [
      { text: 'I use long unique passwords or a password manager', pts: 20 },
      { text: 'I use complex passwords but reuse them sometimes', pts: 12 },
      { text: 'I use simple passwords (names, dates)', pts: 4 },
      { text: 'I use the same password for everything', pts: 0 }
    ]
  },
  {
    q: 'Do you use Two-Factor Authentication (2FA)?',
    options: [
      { text: 'Yes, on all important accounts (bank, email, social)', pts: 20 },
      { text: 'Only on my bank app', pts: 12 },
      { text: "I've heard of it but don't use it", pts: 4 },
      { text: "What's 2FA?", pts: 0 }
    ]
  },
  {
    q: 'How do you handle suspicious messages asking for personal info?',
    options: [
      { text: 'I never respond and report/delete them', pts: 20 },
      { text: 'I ignore them without engaging', pts: 14 },
      { text: 'Sometimes I reply to find out what they want', pts: 6 },
      { text: 'I usually respond if they seem official', pts: 0 }
    ]
  },
  {
    q: 'How often do you update your apps and phone software?',
    options: [
      { text: 'I keep automatic updates on — always up to date', pts: 15 },
      { text: 'I update regularly when I remember', pts: 10 },
      { text: 'Rarely — only when something breaks', pts: 3 },
      { text: 'Never — updates feel unnecessary', pts: 0 }
    ]
  },
  {
    q: 'What do you do before clicking links in messages?',
    options: [
      { text: 'I check the sender, hover over the link, and verify the domain', pts: 15 },
      { text: 'I check if the message looks official first', pts: 8 },
      { text: 'I usually click if it looks important', pts: 3 },
      { text: 'I click links without checking', pts: 0 }
    ]
  },
  {
    q: 'How do you use public WiFi (malls, cafes, transport)?',
    options: [
      { text: 'I avoid banking on public WiFi and use a VPN', pts: 10 },
      { text: 'I use mobile data for banking only', pts: 8 },
      { text: 'I use public WiFi but avoid entering passwords', pts: 4 },
      { text: "I use public WiFi for everything — it's free!", pts: 0 }
    ]
  }
];

let scoreState = { current: 0, total: 0, answers: [] };

function initScore() {
  if (!document.getElementById('score-wrapper')) return;
  renderScoreQuestion();
}

function renderScoreQuestion() {
  const wrapper = document.getElementById('score-wrapper');
  const result  = document.getElementById('score-result');
  if (!wrapper) return;

  if (scoreState.current >= SCORE_QUESTIONS.length) {
    renderScoreResult(wrapper, result);
    return;
  }

  result && (result.style.display = 'none');
  wrapper.style.display = 'block';

  const q   = SCORE_QUESTIONS[scoreState.current];
  const tot = SCORE_QUESTIONS.length;
  const pct = (scoreState.current / tot) * 100;

  document.getElementById('score-progress-fill').style.width = pct + '%';
  document.getElementById('score-current').textContent = scoreState.current + 1;
  document.getElementById('score-total').textContent = tot;

  wrapper.innerHTML = `
    <div class="score-question-card">
      <h2>Q${scoreState.current + 1}. ${q.q}</h2>
      <div class="score-options">
        ${q.options.map((opt, i) => `
          <button class="score-option" onclick="selectScoreOption(${i}, ${opt.pts})">
            ${opt.text}
          </button>`).join('')}
      </div>
    </div>`;
}

function selectScoreOption(idx, pts) {
  scoreState.total += pts;
  scoreState.answers.push(idx);
  scoreState.current++;
  renderScoreQuestion();
}

function renderScoreResult(wrapper, result) {
  wrapper.style.display = 'none';
  if (!result) return;
  result.style.display = 'block';

  const maxPts = SCORE_QUESTIONS.reduce((s, q) => s + Math.max(...q.options.map(o => o.pts)), 0);
  const pct = Math.round((scoreState.total / maxPts) * 100);

  let risk, riskClass, riskIcon, summary, recs;

  if (pct >= 70) {
    risk = 'SAFE'; riskClass = 'risk-safe'; riskIcon = '🛡️';
    summary = "Great work! You have strong cybersecurity habits. Keep it up and share what you know with family and friends.";
    recs = ['Continue using unique passwords for all accounts', 'Stay updated on new scam techniques in Nigeria', 'Help educate family members about online safety'];
  } else if (pct >= 40) {
    risk = 'MODERATE RISK'; riskClass = 'risk-moderate'; riskIcon = '⚠️';
    summary = "You have some good habits but there are gaps. A few improvements could significantly reduce your risk.";
    recs = ['Enable 2FA on your bank and email accounts immediately', 'Start using a password manager (try Bitwarden — free)', 'Learn to identify phishing emails and SMS', 'Avoid doing banking on public WiFi'];
  } else {
    risk = 'HIGH RISK'; riskClass = 'risk-high'; riskIcon = '🚨';
    summary = "You are at high risk of being scammed or hacked. Take action today — cybercriminals actively target people with weak security habits.";
    recs = ['Change all your passwords to strong unique ones TODAY', 'Enable 2FA on all accounts, especially banking & email', 'NEVER share OTP, PIN, or passwords with anyone', 'Take our Learn modules — start with Beginner Cybersecurity', 'Be very suspicious of any unsolicited calls/messages'];
  }

  const barColor = pct >= 70 ? 'var(--green-light)' : pct >= 40 ? 'var(--accent-amber)' : 'var(--accent-red)';

  result.innerHTML = `
    <div class="score-result-card">
      <div style="font-size:3rem">${riskIcon}</div>
      <h2 style="margin:12px 0 4px">Your Cyber Safety Score</h2>
      <div class="risk-badge ${riskClass}">${risk}</div>

      <div class="score-bar-wrap">
        <div class="score-bar-label">
          <span>Risk Level</span>
          <span style="color:${barColor};font-weight:700">${pct}/100</span>
        </div>
        <div class="score-bar-track">
          <div class="score-bar-fill" style="width:${pct}%;background:${barColor}"></div>
        </div>
      </div>

      <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:20px">${summary}</p>

      <div class="recommendations">
        <h3>📋 Your Action Plan</h3>
        ${recs.map(r => `<div class="rec-item">${r}</div>`).join('')}
      </div>

      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:28px">
        <button class="btn btn-primary" onclick="restartScore()">🔄 Retake Assessment</button>
        <a href="learn.html" class="btn btn-outline">📚 Start Learning</a>
      </div>
    </div>`;

  localStorage.setItem('csat_safety_score', pct);
  localStorage.setItem('csat_risk_level', risk);
}

function restartScore() {
  scoreState = { current: 0, total: 0, answers: [] };
  document.getElementById('score-progress-fill').style.width = '0%';
  initScore();
}

/* ============================================================
   LEARN PAGE
   ============================================================ */
function initLearn() {
  if (!document.getElementById('learn-main')) return;

  const saved = localStorage.getItem('csat_modules_done') || '[]';
  const done  = JSON.parse(saved);

  // Mark completed modules
  done.forEach(id => {
    const btn = document.querySelector(`.module-btn[data-module="${id}"]`);
    if (btn) {
      const dot = btn.querySelector('.mod-dot');
      if (dot) { dot.style.background = 'var(--green-light)'; }
    }
  });

  // Click handlers
  document.querySelectorAll('.module-btn').forEach(btn => {
    btn.addEventListener('click', () => showModule(btn.dataset.module));
  });

  // Show first module by default
  const firstBtn = document.querySelector('.module-btn');
  if (firstBtn) showModule(firstBtn.dataset.module);
}

function showModule(id) {
  document.querySelectorAll('.module-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.module-btn').forEach(el => el.classList.remove('active'));

  const content = document.getElementById('module-' + id);
  const btn     = document.querySelector(`.module-btn[data-module="${id}"]`);

  if (content) content.classList.add('active');
  if (btn)     btn.classList.add('active');

  // Save progress
  const saved = JSON.parse(localStorage.getItem('csat_modules_done') || '[]');
  if (!saved.includes(id)) {
    saved.push(id);
    localStorage.setItem('csat_modules_done', JSON.stringify(saved));
  }

  // Scroll to content on mobile
  if (window.innerWidth < 900) {
    document.getElementById('learn-main')?.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ============================================================
   REPORT SCAM PAGE
   ============================================================ */
function initReport() {
  const form = document.getElementById('report-form');
  if (!form) return;

  form.addEventListener('submit', handleReportSubmit);
  loadRecentReports();
}

function handleReportSubmit(e) {
  e.preventDefault();
  let valid = true;

  // Validate fields
  const fields = ['report-name','report-phone','report-type','report-desc'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    const err = document.getElementById(id + '-error');
    if (!el.value.trim()) {
      err && err.classList.add('visible');
      el.style.borderColor = 'var(--accent-red)';
      valid = false;
    } else {
      err && err.classList.remove('visible');
      el.style.borderColor = '';
    }
  });

  // Phone validation
  const phone = document.getElementById('report-phone').value.trim();
  if (valid && !/^(\+234|0)[789][01]\d{8}$/.test(phone.replace(/\s/g,''))) {
    document.getElementById('report-phone-error').textContent = 'Enter a valid Nigerian phone number.';
    document.getElementById('report-phone-error').classList.add('visible');
    document.getElementById('report-phone').style.borderColor = 'var(--accent-red)';
    valid = false;
  }

  if (!valid) return;

  const report = {
    id:      Date.now(),
    name:    document.getElementById('report-name').value.trim(),
    phone:   document.getElementById('report-phone').value.trim(),
    type:    document.getElementById('report-type').value,
    desc:    document.getElementById('report-desc').value.trim(),
    contact: document.getElementById('report-contact').value.trim(),
    date:    new Date().toLocaleDateString('en-NG', { day:'numeric', month:'short', year:'numeric' })
  };

  // Save to localStorage (MVP — replace with Firebase for production)
  const existing = JSON.parse(localStorage.getItem('csat_reports') || '[]');
  existing.unshift(report);
  localStorage.setItem('csat_reports', JSON.stringify(existing.slice(0, 50))); // Keep latest 50

  // Show success
  document.getElementById('report-success').classList.add('visible');
  document.getElementById('report-form').reset();
  setTimeout(() => document.getElementById('report-success').classList.remove('visible'), 5000);

  loadRecentReports();
  showToast('Report submitted. Thank you! 🙏');
}

function loadRecentReports() {
  const tbody = document.getElementById('reports-tbody');
  if (!tbody) return;

  const reports = JSON.parse(localStorage.getItem('csat_reports') || '[]');
  if (!reports.length) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">No reports yet</td></tr>';
    return;
  }

  tbody.innerHTML = reports.slice(0, 5).map(r => `
    <tr>
      <td>${r.date}</td>
      <td><span class="quiz-type-badge ${getTypeBadge(r.type)}" style="font-size:0.7rem">${r.type}</span></td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(r.desc.substring(0,80))}…</td>
      <td style="color:var(--green-light)">Logged</td>
    </tr>`).join('');
}

function getTypeBadge(type) {
  const map = { Phishing: 'badge-phishing', Scam: 'badge-scam', 'Fake Job': 'badge-general', 'Account Hack': 'badge-password', Other: 'badge-safe' };
  return map[type] || 'badge-general';
}

/* ============================================================
   PAGE ROUTER — auto-init based on current page
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page.includes('chat'))   initChat();
  if (page.includes('quiz'))   initQuiz();
  if (page.includes('score') || page.includes('index')) initScore();
  if (page.includes('learn'))  initLearn();
  if (page.includes('report')) initReport();

  // Index page — load saved score
  const savedScore = localStorage.getItem('csat_safety_score');
  const scoreEl = document.getElementById('user-score-display');
  if (scoreEl && savedScore) {
    scoreEl.textContent = savedScore + '/100';
  }
});
