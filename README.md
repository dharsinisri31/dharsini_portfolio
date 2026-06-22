# Dharsini Sri V S — Portfolio

A modern, responsive portfolio built with React (MERN stack frontend) featuring a **light blue & black** theme with a custom cursor.

## ✨ Features
- Custom animated cursor (light blue theme)
- Smooth scroll navigation
- Animated typewriter effect on Home
- Skills with progress bars + icons
- Project cards with tech badges
- Education timeline
- Contact form (mailto)
- LinkedIn & GitHub social links
- **Download Resume** button
- Fully responsive (mobile-friendly)
- Deployed-ready for Vercel

## 🚀 Deploy to Vercel (3 steps)

### Option 1 — Vercel CLI
```bash
npm install -g vercel
cd portfolio
npm install
vercel
```

### Option 2 — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Set **Framework Preset** to `Create React App`
5. Click **Deploy** — done!

## 🛠 Local Development
```bash
npm install
npm start
# Opens at http://localhost:3000
```

## 📁 Project Structure
```
portfolio/
├── public/
│   ├── index.html
│   └── Dharsini_Resume.pdf   ← Your resume (auto-downloads)
├── src/
│   ├── components/
│   │   ├── Navbar.js / .css
│   │   └── Footer.js / .css
│   ├── pages/
│   │   ├── Home.js / .css
│   │   ├── About.js / .css
│   │   ├── Skills.js / .css
│   │   ├── Projects.js / .css
│   │   ├── Education.js / .css
│   │   └── Contact.js / .css
│   ├── App.js / App.css
│   └── index.js / index.css
├── vercel.json
└── package.json
```

## 🔗 Update Your Links
- Replace `https://linkedin.com/in/dharsinisri` with your real LinkedIn URL
- Replace `https://github.com/dharsinisri` with your real GitHub URL

## 📦 Tech Stack
- React 18
- React Router DOM
- React Icons
- Framer Motion
- Space Grotesk + JetBrains Mono fonts
