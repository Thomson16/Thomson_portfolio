# Thomson — 3D Portfolio Website

A modern, animated portfolio website with a live 3D data-node hero scene, glassmorphism UI, dark/light mode, and interactive project modals.

## 📁 Folder Structure

```
portfolio/
├── index.html               ← main page (open this in a browser)
├── css/
│   └── style.css            ← all styling, theme tokens, animations
├── js/
│   ├── three-scene.js        ← 3D hero animation (Three.js)
│   └── main.js               ← preloader, cursor, theme toggle, modals, contact form
├── backend/
│   ├── server.js             ← Express API for the contact form
│   ├── package.json
│   └── .env.example          ← copy to .env and fill in to enable email notifications
└── assets/
    └── resume/
        └── (put Thomson_Resume.pdf here)
```

## 🚀 Run everything with ONE command

The backend server now serves the whole website too — frontend and contact
form, both from one process.

```bash
cd portfolio/backend
npm install
npm start
```

Then open **http://localhost:5000** in your browser. That's it — the 3D
hero, all sections, and the working contact form are all live.

(Opening `index.html` directly by double-clicking still works for just
*looking* at the site, but the contact form only works when the backend
above is running, since that's what receives the messages.)

## 📧 Receiving contact form messages

Every message is saved automatically to `backend/messages.json` — open that
file any time to see what's come in, or visit
`http://localhost:5000/api/messages` while the server is running.

**To also get an email when someone messages you:**
1. `cd backend`
2. `cp .env.example .env`
3. Open `.env` and fill in `SMTP_PASS` with a Gmail **App Password** (Google
   Account → Security → App Passwords — not your normal Gmail password)
4. Restart the server (`npm start`)

`SMTP_USER` and `CONTACT_TO_EMAIL` are already set to
`sonthomson791@gmail.com` for you.

## 🌍 Deploying so it's live on the internet

Since one server handles everything, deployment is one step. Push the
`portfolio` folder to a Node host:
- **Render** or **Railway**: connect your GitHub repo, set the start command
  to `cd backend && npm install && npm start`, add your `.env` values as
  environment variables in their dashboard
- Any VPS: `npm install && npm start` inside `backend/`, then point a domain
  at that server's port (or put it behind Nginx)

## 🎨 Color & type system

All colors and fonts are defined once as CSS variables at the top of
`css/style.css`, so the whole site stays consistent automatically:

| Role | Token | Value |
|---|---|---|
| Background | `--bg` | deep navy `#0B0E14` |
| Card surface | `--card` | `#161B26` |
| Primary text | `--text` | `#E8E6E1` |
| Muted text | `--text-dim` | `#8C92A3` |
| Primary accent (CTAs, highlights) | `--amber` | `#F2A65A` |
| Secondary accent (data/teal) | `--teal` | `#2DD4BF` |
| Error | `--error` | `#E2685A` |
| Success | `--success` | `#3DD68C` |

Fonts: **Space Grotesk** for headings, **Inter** for body copy, **JetBrains
Mono** for labels/eyebrows/code-like text — three distinct typefaces, each
with one job, so nothing competes. Switching `data-theme="light"` on
`<body>` swaps every surface/text color at once since everything references
these variables — there's nothing to hand-edit per element.

## ✨ Features included

- Animated preloader with progress bar
- Custom cursor (dot + trailing ring) on desktop
- Scroll progress bar at the top of the page
- Live 3D connected data-node network in the hero (Three.js), reacts to mouse movement
- Typed/looping role text in the hero
- Dark / light mode toggle
- Scroll-reveal animations on every section
- Tilt effect on project cards (3D perspective on hover)
- Click-to-expand project detail modals
- Back-to-top button
- Fully responsive (mobile, tablet, desktop)
- Respects `prefers-reduced-motion` for accessibility

## 🛠 To personalize

1. **Resume**: add your real PDF to `assets/resume/Thomson_Resume.pdf` (the download button already points here)
2. **Contact links**: open `index.html`, find the `#contact` section, replace the `#` hrefs with your real LinkedIn/GitHub URLs and update the email
3. **Contact form**: already wired to the included Express backend (see "Running the backend" above) — messages are saved and optionally emailed to you
4. **Project details**: edit the `projectData` object near the top of `js/main.js` to change what shows in each project's modal
5. **Colors/fonts**: all defined as CSS variables at the top of `css/style.css` under `:root`

## 📦 Deploying

This is a static site — drop the whole `portfolio` folder into:
- **GitHub Pages**: push to a repo, enable Pages on the `main` branch
- **Netlify / Vercel**: drag-and-drop the folder onto their dashboard
- Any static web host

No build tools, no dependencies to install (Three.js loads from a CDN).
