# The Human Firewall — Security Awareness Training Program

An interactive, browser-based security awareness training application built for **Pratinik Infotech's Cybersecurity — Project 1**. It teaches core security habits and tests them with a live phishing simulation, all in a single page with no backend or dependencies.

**Live demo:** just open `index.html` — no build step, no install.

---

## What it does

Employees are usually the weakest link in an organization's security, not because they're careless, but because they've never been shown what an attack actually looks like. This app closes that gap in two parts:

### 1. Training Modules
Three expandable "case file" cards covering the topics identified in the project brief:

| Module | Covers |
|---|---|
| **Phishing Awareness** | Domain mismatches, manufactured urgency, mismatched links, generic greetings, credential requests |
| **Password Hygiene** | Passphrase length, unique passwords per account, password managers, MFA, never sharing credentials |
| **Social Engineering** | Pretexting, authority pressure, tailgating, out-of-band verification |

### 2. The Inbox Test (Phishing Simulation)
A simulated inbox of **8 messages** — 4 phishing, 4 legitimate — pulled from realistic scenarios:

- Spoofed IT support domain
- Lookalike Amazon domain (`amaz0n-secure.com`)
- CEO fraud / gift card scam
- Fake Microsoft 365 storage alert
- Genuine internal HR, GitHub, Google, and team-lead emails for contrast

For each message the learner flags it as **Phishing** or **Safe** and gets immediate feedback explaining exactly why that call was right or wrong. At the end, a results screen shows a score and a full per-message breakdown — satisfying the project's "assess and measure effectiveness" objective.

---

## Tech stack

Plain, dependency-free front end:

- **HTML5** — structure (`index.html`)
- **CSS3** — styling, no framework (`styles.css`)
- **Vanilla JavaScript** — all interactivity and simulation logic (`script.js`)
- **Google Fonts** — IBM Plex Mono / IBM Plex Sans

No build tools, no npm install, no server required.

## File structure

```
.
├── index.html      # page structure — hero, modules, simulation, results
├── styles.css       # all visual styling (dark "case file" theme)
└── script.js         # accordion logic + inbox simulation engine
```

## Running it locally

Just open `index.html` in a browser. If you want it served over HTTP (recommended for consistent behavior):

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## Customizing the simulation

All simulation content lives in the `MESSAGES` array at the top of `script.js`. Each entry follows this shape:

```js
{
  sender: 'IT Support',
  email: 'it-support@company-verify-portal.com',
  subject: 'Action Required: Password Expires in 24 Hours',
  body: '...',
  link: 'hxxp://company-verify-portal.com/reset',   // or null
  isPhishing: true,
  flags: [ '...reasoning shown after answering...' ]
}
```

Add, remove, or edit entries here to build a different message set — the progress bar, scoring, and results table all adapt automatically to the array length.

## Project background

Built against the following brief:

- **Problem:** Employees lack awareness of cybersecurity best practices, making the organization susceptible to social engineering attacks.
- **Objectives:** Develop and deliver a security awareness training program covering phishing, password hygiene, and social engineering, and measure its effectiveness through simulation.
- **Scope:** Training program development, training materials, training sessions/simulations, and effectiveness assessment.

A full project report (problem statement, objectives, key tasks, goals, scope, and implementation summary) is included separately as `security_awareness_report.pdf`.

## Author

Thouna — B.E. Artificial Intelligence and Data Science, East Point College of Engineering and Technology (VTU)
