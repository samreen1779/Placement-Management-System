# Agent Instructions for Placement Management System

## Project overview
- React + Vite single-page app.
- Uses `react-router-dom` for client-side navigation.
- App entry point: `src/main.jsx` and `src/App.jsx`.
- Layout wrapper: `src/components/Layout/Layout.jsx`.
- Pages live under `src/pages/`.
- Shared UI pieces live under `src/components/`.

## Useful commands
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run lint`

## Style and conventions
- JSX files use `.jsx` extension.
- Prefer functional components.
- CSS is mostly local to components and pages.
- Keep routing definitions in `src/App.jsx`.

## What to do first
- For UI changes, inspect `src/components/` and `src/pages/`.
- For layout or routing changes, inspect `src/App.jsx` and `src/components/Layout/Layout.jsx`.
- For global styles, inspect `src/App.css` and `src/index.css`.

## What to avoid
- Do not add backend or server-side code; this repo is frontend only.
- Do not assume TypeScript or CSS modules are configured.

## Notes for AI agents
- The repo appears to be scaffolded from Vite React template.
- There is no existing `.github/copilot-instructions.md` or `AGENTS.md` file.
- Keep instructions simple and link to existing docs rather than duplicating them.
