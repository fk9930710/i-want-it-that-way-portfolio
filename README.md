# I WANT IT THAT WAY

React + Vite portfolio framework for a CG Generalist working across images, tools, games, visual work, and AI-assisted production.

## Run locally

```bash
npm install
npm run dev
```

The local development server is fixed to `http://127.0.0.1:5176`. It will fail instead of switching ports if 5176 is already occupied.

## Current structure

- Editorial home page with the About preview as the largest block
- Manually ordered project data in `src/main.jsx`
- Multi-select primary tags: CG, Apps / Tools, Game, Visual, AI
- Optional Role and Status filters
- Responsive desktop and mobile layouts
- English interface and headings with Chinese body copy

The current artwork is intentionally generated with CSS placeholders. Replace each `.project-art` area with real stills, clips, or project thumbnails when assets are ready.
