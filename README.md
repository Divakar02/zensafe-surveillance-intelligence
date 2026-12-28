# ZenSafe — Public Safety Intelligence

ZenSafe is a safety operations dashboard concept for monitoring incident alerts, reviewing case activity, coordinating notifications and locating nearby camera coverage.

## Architecture

- **Frontend:** React 18 + Vite in `frontend/`
- **Backend:** Node.js + Express + MongoDB in `backend/`
- **Hosting:** Vercel-ready frontend and a separately hosted Express API

## Run locally

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Set MONGODB_URI and optional mail settings in .env
npm run dev
```

The API listens on `http://localhost:5000`; check `/api/health`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# For local development: VITE_API_URL=http://localhost:5000
npm run dev
```

## Deploy frontend to Vercel

1. Import this GitHub repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add `VITE_API_URL` with your deployed backend's HTTPS URL.
7. Deploy. The included `frontend/vercel.json` handles React Router deep links.

## Deploy backend

Deploy the `backend` directory as a Node web service on a Node-compatible host.

Configure these environment variables in the host dashboard:

- `MONGODB_URI`: your MongoDB connection string
- `CORS_ORIGIN`: deployed frontend origin (comma-separated for multiple origins)
- `PORT`: supplied by the host, if applicable
- SMTP variables only when mail delivery is configured

Never commit real credentials or put database connection strings in frontend code.

## Production notes

Some pages still contain prototype/sample analytics and camera-footage references. Those values must not be treated as verified live operational data. Connect a secured, authenticated data source before use in a real public-safety environment. ZenSafe is not an emergency dispatch service.


## Deploy to GitHub Pages

The project is configured for a GitHub Pages project site at:

`https://divakar02.github.io/Zensafe_React/`

The `.github/workflows/deploy-pages.yml` workflow builds the `frontend/` directory and publishes `frontend/dist` whenever frontend code is pushed to `main`. App navigation uses hash routes so dashboard pages work on GitHub Pages without custom server rewrites.

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions** if it is not already selected. The Pages feature must be available for this repository. If GitHub does not permit Pages for this private repository on the current plan, make the repository public or use a supported hosting plan/provider.

GitHub Pages hosts only the frontend. To enable API-backed alerts, contacts, email notifications and the assistant, deploy the `backend/` service separately and set `VITE_API_URL` to its HTTPS URL before the Pages build. The current Pages workflow builds a frontend preview without a configured production API.
