# ZenSafe — Public Safety Intelligence Platform

<p align="center">
  <strong>A MERN-stack public-safety operations dashboard concept</strong><br />
  Incident awareness · Case intelligence · Community notifications · Camera coverage
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Build-Vite-646CFF?logo=vite&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/Status-Prototype-informational" />
</p>

**ZenSafe** is a web-based public-safety intelligence dashboard concept designed to bring key safety operations into one interface. It provides a central workspace for reviewing incident alerts, understanding case activity, coordinating notifications, viewing camera-network coverage and interacting with an assistant-style interface.

The project is built using the **MERN stack — MongoDB, Express.js, React.js and Node.js**. The frontend and backend are separate applications: React provides the user interface, while the Express API exposes backend services and uses MongoDB through Mongoose for persistence.

> **Project status:** ZenSafe is a working prototype. Some dashboard values, analytics, camera references and assistant interactions may be sample, demonstration or UI-level data. It is not a verified live surveillance network, emergency dispatch system or production-ready public-safety service.

---

## Contents

- [The idea](#the-idea)
- [Goals and modules](#goals-and-modules)
- [How the workflow works](#how-the-workflow-works)
- [Architecture](#architecture)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Backend API reference](#backend-api-reference)
- [Getting started](#getting-started)
- [Environment configuration](#environment-configuration)
- [Deployment](#deployment)
- [Security and production considerations](#security-and-production-considerations)
- [Roadmap](#roadmap)

---

## The idea

Public-safety information can be distributed across different teams, communication channels and systems. ZenSafe explores how a unified digital workspace could help authorised operators review information and coordinate follow-up actions without constantly switching between disconnected interfaces.

The platform is organised around a simple operational cycle:

1. **Observe** — review incoming or recorded safety information and incident alerts.
2. **Understand** — inspect case activity and dashboard summaries.
3. **Coordinate** — prepare and send communications to residents or authorities through configured services.
4. **Locate** — review camera-network and nearby-coverage information.
5. **Assist** — use the assistant interface as an additional interaction point.

ZenSafe is an interface and software prototype exploring this workflow. It does not independently verify incidents or replace trained emergency personnel.

## Goals and modules

| Module | Purpose |
| --- | --- |
| **Overview** | A consolidated dashboard for key indicators, activity summaries and operational context. |
| **Live Alerts** | A workspace for reviewing alert records and alert counts. |
| **Case Intelligence** | A case and stakeholder-oriented view for understanding operational activity. |
| **Notify Centre** | A communication workspace for preparing notifications to residents and authorities. |
| **Camera Network** | A place to review nearby camera or coverage references. It does not imply that live camera feeds are connected. |
| **AI Assistant** | An assistant-style interface for exploring a conversational support workflow. Do not assume production AI integration unless separately configured. |
| **Workspace Settings** | A dedicated area for application and workspace preferences. |

## How the workflow works

The intended operator journey is:

```mermaid
flowchart TD
    A[Open ZenSafe workspace] --> B[Overview dashboard]
    B --> C[Review alerts]
    C --> D[Inspect case intelligence]
    D --> E{Follow-up required?}
    E -- Yes --> F[Notify residents or authorities]
    E -- No --> G[Continue monitoring]
    F --> H[Review camera coverage context]
    H --> G
    G --> I[Return to overview]
```

### Data and request flow

1. A user opens the React application in the browser.
2. React Router selects the requested dashboard page.
3. When a page needs backend data, the frontend can send an HTTP request to the API using the configured API base URL.
4. Express receives the request, applies middleware such as JSON parsing and CORS checks, and forwards it to the relevant route/controller.
5. Controllers use Mongoose models to read or write MongoDB records where implemented.
6. The API returns a JSON response, which the frontend can render.

Email delivery is handled on the server side through the mail-related backend modules and requires valid mail-provider configuration. Never expose mail credentials or database credentials in browser code.

---

## Architecture

ZenSafe follows a **separated MERN architecture**:

- **Presentation layer — React:** renders the dashboard, navigation, forms, charts and interaction states.
- **API layer — Node.js + Express:** exposes REST endpoints, applies middleware and coordinates backend operations.
- **Data layer — MongoDB + Mongoose:** stores application records through defined schemas and models.
- **External service layer — SMTP/Nodemailer:** supports email delivery when correctly configured.
- **Hosting layer:** the static frontend and API are deployed independently.

### High-level architecture

```mermaid
flowchart LR
    U[Operator / Browser] --> FE[React 18 + Vite frontend]
    FE -->|HTTPS / JSON API| API[Node.js + Express API]
    API --> DB[(MongoDB Atlas)]
    API --> MAIL[SMTP provider via Nodemailer]
    GH[GitHub Actions] -->|Build and publish| PAGES[GitHub Pages]
    RENDER[Render] --> API
    PAGES --> U
```

### Backend request lifecycle

```mermaid
flowchart TD
    A[Frontend API request] --> B[Express application]
    B --> C[JSON and CORS middleware]
    C --> D[Route]
    D --> E[Controller / service logic]
    E --> F[Mongoose model]
    F --> G[(MongoDB)]
    G --> H[JSON response]
    H --> I[Frontend state and UI]
```

### Architectural notes

- The frontend is a Vite-built single-page application.
- The app uses hash-based routing so routes work on a GitHub Pages project site.
- The API is a separately deployed Express service.
- MongoDB connectivity is configured through an environment variable and Mongoose.
- The backend includes route groups for alerts, dashboard statistics, residents, authorities and mail operations.
- Socket.IO packages are present in the dependency manifests, but their presence alone does not mean a live real-time event pipeline is active.
- A page existing in the interface does not guarantee that every screen is connected to a live data source.

---

## Technology stack

### Core MERN stack

| Technology | Role in ZenSafe |
| --- | --- |
| **MongoDB** | Document database for persistent application records. |
| **Express.js** | Backend web framework for REST API routes and middleware. |
| **React.js 18** | Component-based frontend and dashboard interface. |
| **Node.js** | JavaScript runtime for the backend API. |
| **Mongoose** | MongoDB object modelling, schemas and database operations. |

### Frontend technologies

- **Vite** — frontend development server and production build tooling.
- **React Router DOM** — client-side navigation using `HashRouter`.
- **Axios** — HTTP client dependency for API communication.
- **Recharts** — charting and data-visualisation components.
- **Framer Motion** and **React Spring** — interface animation libraries.
- **Lucide React** and **React Icons** — icon systems.
- **Tailwind CSS** — utility CSS framework available in the frontend toolchain.
- **CSS** — custom styling, responsive layouts, theme and dashboard components.
- **Lottie React / Lottie Player** — animation support.

### Backend and supporting technologies

- **Express** — HTTP server and REST API.
- **Mongoose** — MongoDB data modelling.
- **CORS** — cross-origin request policy.
- **dotenv** — environment variable loading.
- **Nodemailer** — SMTP-based email delivery.
- **Socket.IO** — dependency included for possible real-time communication extensions; a working socket workflow should be implemented and verified before describing it as active.
- **Nodemon** — backend development auto-restart utility.

### Development and deployment

- **Git and GitHub** — source control and repository hosting.
- **GitHub Actions** — automated frontend build and GitHub Pages deployment.
- **GitHub Pages** — static frontend hosting.
- **Render** — backend API hosting.
- **MongoDB Atlas** — managed MongoDB hosting.

---

## Project structure

The repository is organised as a frontend application and a backend API:

```text
ZenSafe/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml       # GitHub Pages build and deployment
│
├── frontend/
│   ├── public/                    # Static frontend assets
│   ├── src/
│   │   ├── components/            # Shared UI components
│   │   ├── constants/             # Navigation and application constants
│   │   ├── pages/                 # Dashboard screens
│   │   ├── services/              # Frontend service/API utilities
│   │   ├── App.jsx                # Application layout and routes
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles
│   ├── .env.example               # Frontend environment template
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── config/                # Database and mail configuration
│   │   ├── controllers/           # Request/business logic
│   │   ├── models/                # Mongoose schemas and models
│   │   ├── routes/                # Express route definitions
│   │   └── services/              # Reusable backend services
│   ├── data/                      # Static or supporting data, if used
│   ├── .env.example               # Backend environment template
│   ├── app.js                     # Express application entry point
│   └── package.json
│
└── README.md
```

The structure above describes the main application organisation. Individual files may evolve as the project develops.

---

## Backend API reference

All endpoints below are mounted by the Express application. Replace `<API_BASE_URL>` with the deployed API origin or local backend URL.

### Health

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Checks whether the API process is responding. |

Example:

```bash
curl https://zensafe-api.onrender.com/api/health
```

### Alerts — `/api/alerts`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/fetch-alerts` | Retrieve alert records. |
| GET | `/fetch-alert-count` | Retrieve the total alert count. |
| DELETE | `/delete-alerts/:id` | Delete an alert by its MongoDB document ID. |

### Dashboard — `/api/dashboard`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/fetch-stats` | Retrieve dashboard statistics. |
| POST | `/update-stats` | Submit dashboard-statistics updates. |

### Residents — `/api/residents`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/add-resident` | Add a resident record. |
| GET | `/get-residents` | Retrieve resident records. |

### Authorities — `/api/authorities`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/add-authority` | Add an authority record. |
| GET | `/get-authorities` | Retrieve authority records. |

### Mail — `/api/mail`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/send-resident-alert` | Trigger an email notification to residents. |
| POST | `/send-authority-alert` | Trigger an email notification to authorities. |

**Important:** These paths document the routes currently registered in the backend. Request-body fields, validation rules and delivery behaviour should be checked against the corresponding controllers and mail configuration before integrating another client. The API currently does not document a complete authentication or authorisation layer.

---

## Getting started

### Prerequisites

Install the following before running ZenSafe locally:

- Node.js (LTS recommended)
- npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Divakar02/Zensafe_React.git
cd Zensafe_React
```

### 2. Configure and run the backend

```bash
cd backend
npm install
```

Create a local environment file from the template:

**macOS / Linux**
```bash
cp .env.example .env
```

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

Edit `.env` and provide your own MongoDB connection string and any mail-provider settings required by the mail configuration.

Start the backend:

```bash
npm run dev
```

The default local API address is:

`http://localhost:5000`

Verify the process:

`http://localhost:5000/api/health`

### 3. Configure and run the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create the frontend environment file:

**macOS / Linux**
```bash
cp .env.example .env
```

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

For local development, set:

```env
VITE_API_URL=http://localhost:5000
```

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

### 4. Build the frontend

From the `frontend/` directory:

```bash
npm run build
npm run preview
```

The production build is generated in `frontend/dist`.

---

## Environment configuration

### Backend — `backend/.env`

Use the supplied `backend/.env.example` as a template. Common settings include:

| Variable | Description |
| --- | --- |
| `PORT` | Port for the Express server. Hosting platforms may inject this automatically. |
| `NODE_ENV` | Runtime environment, such as `development` or `production`. |
| `MONGODB_URI` | MongoDB connection string used by the backend. |
| `CORS_ORIGIN` | Allowed frontend origin(s). Multiple origins can be comma-separated. |
| Mail settings | SMTP or provider credentials required by the configured mail module. |

### Frontend — `frontend/.env`

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Base URL of the backend API. Use the local API URL for development and the deployed HTTPS API origin for production. |

Vite exposes variables prefixed with `VITE_` to browser-side code. **Never place secrets, database credentials, SMTP passwords or private API keys in frontend environment variables.**

Do not commit real `.env` files. Keep only safe example placeholders in the repository.

---

## Deployment

ZenSafe uses independent deployments for the frontend and backend.

### Current deployment targets

| Component | Provider | Address |
| --- | --- | --- |
| Frontend | GitHub Pages | [Open ZenSafe](https://divakar02.github.io/Zensafe_React/) |
| Backend API | Render | [API health check](https://zensafe-api.onrender.com/api/health) |
| Database | MongoDB Atlas | Managed database; connection string is stored in Render environment settings. |

### Frontend — GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. The workflow builds the `frontend/` project and publishes the generated `frontend/dist` output to GitHub Pages.

The Vite configuration uses the project-site base path `/Zensafe_React/`, and the app uses `HashRouter` for client-side navigation.

To configure GitHub Pages:

1. Open the repository's **Settings → Pages**.
2. Set the deployment source to **GitHub Actions**.
3. Push changes to the `main` branch to trigger the workflow.
4. Check the **Actions** tab and confirm that the build and deploy jobs succeed.

The Pages build must receive the deployed API URL as `VITE_API_URL` if the frontend is expected to call the hosted backend.

### Backend — Render

Deploy the `backend/` directory as a Node web service.

Typical service configuration:

- **Root directory:** `backend`
- **Build command:** `npm ci`
- **Start command:** `npm start`

Set the backend environment variables in the Render dashboard. At minimum, configure a valid `MONGODB_URI`, `NODE_ENV=production` and the correct `CORS_ORIGIN` for the frontend origin. Keep only one entry for each environment-variable key.

After deployment, check:

`https://zensafe-api.onrender.com/api/health`

A successful health response confirms that the API process is responding; it does not by itself prove that every database-backed route, email integration or frontend feature is working.

---

## Security and production considerations

ZenSafe is a prototype and must not be used as an operational emergency-response or surveillance system without substantial additional engineering.

Before production use, the project needs, at minimum:

- Authentication and role-based authorisation for residents, operators and authorities.
- Server-side input validation, sanitisation, rate limiting and secure error handling.
- A documented data-retention, privacy and consent policy.
- Secure handling of personal information and location data.
- Audit logs for sensitive actions and notification delivery.
- Verified, authorised camera integrations with access controls; no assumption that a camera listing is a live feed.
- Tested notification delivery, retries, failure handling and abuse prevention.
- Monitoring, backups, database access restrictions and incident-response procedures.
- End-to-end tests and security review of every API route.
- Clear separation of demonstration data from verified operational data.

**Credential hygiene:** if a database URI, password or API key is ever exposed, rotate the credential immediately and update the hosting environment. Removing a secret from the latest source file does not remove it from Git history.

## Roadmap

Potential next steps for the project:

- [ ] Implement secure authentication and role-based access.
- [ ] Complete API integration across dashboard modules.
- [ ] Add request validation and automated backend tests.
- [ ] Separate sample metrics from persisted operational records.
- [ ] Implement verified real-time alert delivery if required.
- [ ] Add audited camera-provider integrations and map-based coverage.
- [ ] Add delivery status, retry handling and notification history.
- [ ] Improve observability, accessibility and deployment checks.
- [ ] Document API request and response schemas with OpenAPI/Swagger.

---

## Contributing

Contributions, bug reports and improvement ideas are welcome. For significant changes, open an issue first to discuss the proposed implementation. Keep credentials out of commits and include clear steps to reproduce reported bugs.

## Disclaimer

ZenSafe is an educational/prototype software project intended to explore a unified public-safety dashboard workflow. It is not affiliated with any government emergency service and must not be relied upon for emergency reporting, dispatch, law-enforcement decisions or real-time surveillance.

---

<p align="center">
  <strong>ZenSafe</strong><br />
  A unified interface concept for more informed public-safety operations.
</p>
