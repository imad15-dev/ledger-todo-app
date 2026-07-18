# Ledger — A Minimal Daily Task List

A small front-end project: a task list styled like a paper ledger, built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools — just the fundamentals.

**[Live Demo](#)** *(add your deployed link here once published — see below)*

![Ledger app screenshot](docs/screenshot.png)

## Features

- Add tasks via a simple input form
- Mark tasks as done / not done (with a visual strike-through)
- Delete individual tasks
- Clear all completed tasks in one click
- Live count of open vs. completed tasks
- **Persists data** using the browser's `localStorage` — your list survives a page refresh
- Fully responsive layout (mobile-friendly)
- Accessible: visible keyboard focus states, `aria-live` region for screen readers, respects `prefers-reduced-motion`

## Why I built this

I wanted a small, complete project to practice core front-end fundamentals without relying on a framework: DOM manipulation, event handling, and browser storage. It's simple by design — the goal was to get the fundamentals right rather than add unnecessary complexity.

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties (CSS variables), Flexbox layout, responsive design
- **JavaScript (ES6+)** — DOM APIs, `localStorage`, array methods (`filter`, `find`), template-free rendering

## How It Works

- Tasks are stored as an array of objects (`{ id, text, done }`) in memory and synced to `localStorage` on every change.
- The UI re-renders from that array each time a task is added, toggled, or removed — a simple one-directional data flow (state → render), similar in spirit to how frameworks like React think about UI.

## Running It Locally

No build step required.

```bash
git clone https://github.com/<your-username>/ledger-todo-app.git
cd ledger-todo-app
# then just open index.html in your browser
```

Or serve it locally:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deploying (free, takes 2 minutes)

**Option A — GitHub Pages:**
1. Push this repo to GitHub.
2. Go to **Settings → Pages** in your repo.
3. Under "Source," select the `main` branch and `/ (root)` folder.
4. Your site will be live at `https://<your-username>.github.io/ledger-todo-app/`

**Option B — Netlify / Vercel:** Drag and drop the project folder onto [netlify.com/drop](https://app.netlify.com/drop) for an instant live link.

## Possible Future Improvements

- Drag-and-drop task reordering
- Due dates / priority tags
- Dark mode toggle

## License

MIT
