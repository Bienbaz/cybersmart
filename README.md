# 🛡️ CyberSmart AI Tutor

**Free AI-powered cybersecurity education for underserved communities in Nigeria**

Built for the 3MTT Tech Showcase · 2024

---

## 🎯 Overview

CyberSmart AI Tutor is a production-ready, mobile-friendly web platform that teaches cybersecurity, digital safety, and financial awareness through interactive AI features. It's specifically designed for Nigerian communities with Hausa language support.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Chat Tutor** | Rule-based smart responses + optional OpenAI GPT integration |
| 🎯 **Scam Detection Quiz** | 7 real Nigerian phishing/scam scenarios, randomised each round |
| 📊 **Cyber Safety Score** | 6-question risk assessment with personalised action plan |
| 📚 **Learning Modules** | 6 structured modules from Beginner to Advanced |
| 🚨 **Report a Scam** | Form with localStorage persistence (Firebase-ready) |
| 🇳🇬 **Hausa Toggle** | Full UI language toggle between English and Hausa |
| 📱 **PWA Support** | Installable, offline-capable Progressive Web App |

---

## 🗂️ Project Structure

```
cybersmart/
├── index.html      # Homepage with hero, features, tips
├── chat.html       # AI Chat Tutor with sidebar quick prompts
├── quiz.html       # Scam detection quiz (randomised)
├── learn.html      # 6 learning modules with sidebar navigation
├── score.html      # Cyber safety risk assessment
├── report.html     # Scam report form + recent reports table
├── style.css       # Complete Nigeria-themed responsive stylesheet
├── app.js          # All JavaScript logic (no framework needed)
├── sw.js           # Service worker for offline PWA support
├── manifest.json   # PWA manifest
└── README.md       # This file
```

---

## 🚀 Quick Start (Zero Setup Required)

### Option 1: Open Directly (Simplest)
Just open `index.html` in any modern browser. All features work immediately — no server needed.

```bash
# On macOS/Linux
open index.html

# Or simply double-click index.html in your file explorer
```

### Option 2: Local Server (Recommended for PWA features)

Using Python:
```bash
cd cybersmart
python3 -m http.server 8080
# Open: http://localhost:8080
```

Using Node.js:
```bash
npm install -g serve
cd cybersmart
serve .
# Open the URL shown in the terminal
```

Using VS Code: Install the **Live Server** extension → right-click `index.html` → "Open with Live Server"

---

## 🌐 Deployment

### Netlify (Recommended — Free)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop the `cybersmart/` folder onto the Netlify dashboard
3. Your site is live in seconds! ✅

### Vercel
```bash
npm install -g vercel
cd cybersmart
vercel deploy
```

### GitHub Pages
1. Push the `cybersmart/` folder to a GitHub repository
2. Go to Settings → Pages → Source: main branch / root
3. Your site is available at `https://username.github.io/repo-name`

---

## 🤖 OpenAI API Integration (Optional)

By default, the AI Tutor uses a sophisticated rule-based system covering all major cybersecurity topics. For full GPT-powered responses:

1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. On the Chat page, find the "Optional: OpenAI API Key" field in the sidebar
3. Enter your key — it stays on your device and is never stored on any server

The app automatically falls back to the rule-based system if no key is provided or if the API fails.

**Cost:** GPT-3.5-turbo costs approximately $0.002 per conversation (very affordable).

---

## 🔥 Firebase Integration (Production Upgrade)

To replace localStorage with Firebase for persistent scam reports:

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Add your Firebase config to `app.js`:

```javascript
// Add to the top of app.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  // ... rest of config
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
```

3. Update `handleReportSubmit` in `app.js` to use `addDoc(collection(db, "reports"), report)` instead of localStorage.

---

## 🌍 Hausa Language Support

Click the "🇳🇬 Hausa" button in the top navigation to toggle the interface language. Currently translated:
- Navigation links
- Hero section (title, subtitle, CTA buttons)
- Language toggle button itself

To add more translations, edit the `translations` object in `app.js`.

---

## 📱 PWA / Offline Installation

On mobile (Chrome/Safari):
1. Visit the deployed URL
2. Tap the browser menu → "Add to Home Screen"
3. The app installs and works offline

The service worker (`sw.js`) caches all pages, styles, and scripts for offline use.

---

## 🎨 Customisation

All colours are defined as CSS variables in `style.css`:

```css
:root {
  --green-dark:   #00622B;   /* Nigeria flag dark green */
  --green-mid:    #008C3A;   /* Medium green */
  --green-light:  #00C44F;   /* Accent/interactive green */
  --dark:         #0A1F12;   /* Background */
  /* ... */
}
```

---

## 🛡️ Security Notes

- **No tracking:** No analytics, cookies, or external tracking
- **No data collection:** All user data (quiz scores, reports) stays on the user's device in localStorage
- **API keys:** OpenAI API keys entered by users are stored only in memory (not in localStorage or cookies)
- **HTTPS required:** Deploy with HTTPS for service worker support and security

---

## 📊 Tech Stack

- **Frontend:** Pure HTML5, CSS3 (CSS Variables + Grid + Flexbox), Vanilla JavaScript (ES6+)
- **Fonts:** Google Fonts (Sora + JetBrains Mono)
- **Storage:** localStorage (MVP) | Firebase-ready
- **AI:** Rule-based NLP + optional OpenAI GPT-3.5-turbo
- **PWA:** Service Worker + Web App Manifest
- **Build:** Zero build tools — drop files onto any web host

---

## 📞 Useful Resources for Nigerians

| Resource | Contact |
|----------|---------|
| EFCC Cybercrime | efcc.gov.ng · 0800-2255-3322 |
| NITDA | nitda.gov.ng |
| CBN Fraud | cbn.gov.ng |
| Nigerian Police Cybercrime | 0800-225-5772 |

---

## 🙏 Credits

Built with ❤️ for the Nigerian tech community.

**3MTT Nigeria** — The 3 Million Technical Talent programme empowering Nigerians with digital skills.

---

*"Knowledge is the first line of defence against cybercrime."*
