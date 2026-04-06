# FarmPulse — Frontend (Vite + React)

This folder contains the frontend for the FarmPulse landing site. It's a Vite + React app with Bootstrap for layout and AOS for scroll animations.

## Quick start

1. Install dependencies

   npm install

2. Run the dev server

   npm run dev

3. Open the app

   Visit http://localhost:5173/ (Vite will print the exact URL)

## Project structure (important files)

- `index.html` — App entry HTML
- `src/main.jsx` — React entry point
- `src/index.css` — Global styles
- `src/landing/` — Landing page components
  - `Header.jsx`, `Hero.jsx`, `Footer.jsx`, etc.
  - `Login.jsx` — Modal login component (uses `Login.css`)
  - `Login.css` — Styles for the login modal and card flip animation

## Notes

- The app uses Bootstrap and icons. If styles look off, ensure `bootstrap` is installed and imported (it is in `Header.jsx`).
- Video and image assets are located under `public/` (e.g. `public/videos/back.mp4`, `public/images/logo.png`).
- If you want to enable OAuth redirects from `Login.jsx`, add the appropriate backend endpoints or update the redirect URIs.

## Troubleshooting

- Port conflict: if Vite complains the port is in use, run `npm run dev -- --port 3000` or set a different port in `vite.config.js`.
- Missing modules: run `npm install` again and verify the `node_modules` folder exists.

## Contributing

Small PRs preferred. Follow the existing code style and keep changes limited to one feature at a time.

---
Generated README and .gitignore by automation. For additional docs, add a top-level README in the repository root.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
