Vedavijnana Website - Deployment Helpers
=======================================

Files added:
- Dockerfile            : multi-stage Dockerfile (build with Node, serve with nginx)
- docker-compose.yml    : quick local run with Docker Compose (exposes port 8080)
- .github/workflows/ci.yml : CI workflow to build the site and upload `dist/` as artifact
- README_DEPLOY.md      : this file

Quick local steps (without Docker)
1. Install Node.js v18+ and npm.
2. From project root:
   npm ci
   npm run dev        # for local development (Vite)
   npm run build      # to produce production-ready static files in `dist/`
   npm run preview    # to preview the built production site locally (Vite command)

Quick Docker steps
1. Build the image:
   docker build -t vedavijnana-site:latest .
2. Run:
   docker run --rm -p 8080:80 vedavijnana-site:latest
   Then open http://localhost:8080

Quick Docker Compose
   docker compose up --build

GitHub Pages / Netlify / Vercel
- This is a Vite static site. After `npm run build`, deploy the `dist/` directory to any static host:
  * Netlify: drag & drop `dist/` or connect the repo (build command: `npm run build`, publish dir: `dist`)
  * Vercel: connect GitHub repo, it will detect Vite and run build automatically.
  * GitHub Pages: use an action or `gh-pages` to publish `dist/`.

Notes & troubleshooting
- If your app uses client-side routing (react-router with history mode), configure nginx to rewrite requests to /index.html.
- If environment variables are required at runtime, prefer injecting them at build time or use a runtime config approach.
