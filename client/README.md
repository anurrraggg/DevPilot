# DevPilot Frontend

This directory contains the Next.js frontend for DevPilot.

See the repository-level [README](../README.md) for the complete architecture, prerequisites, backend setup, environment variables, and local development instructions.

## Development

```powershell
npm install
npm run dev
```

The frontend runs at `http://localhost:3000` and communicates with the backend at `http://localhost:8080` by default.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Configuration

Create `client/.env.local` to override the backend URL:

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```
