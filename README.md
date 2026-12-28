# DevPilot

> **Understand the code you work with.**

DevPilot is a modern full-stack GitHub workspace that brings repository discovery, authentication, and AI-ready codebase context into one focused dashboard.

<div align="center">

[![Java](https://img.shields.io/badge/Java-25-ED8B00?logo=openjdk&logoColor=white)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.2.1-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://docs.docker.com/compose/)

</div>

## Why DevPilot

DevPilot turns a GitHub account into a code-aware workspace:

- **Sign in once** with GitHub OAuth2.
- **Discover repositories** owned or accessible through the authenticated account.
- **Keep context close** through synchronized repository metadata and indexing status.
- **Explore a polished dashboard** built with Next.js, React Query, and shadcn-style components.
- **Prepare for AI answers** with Spring AI, Gemini chat, embeddings, and pgvector-ready PostgreSQL.

---

## System Overview

```mermaid
flowchart LR
    U[Developer] --> C[Next.js 16 Client]
    C -->|Credentialed API requests| B[Spring Boot API]
    C -->|Browser redirect| GH[GitHub OAuth]

    GH -->|Authorization code| B
    B -->|Profile and repository API| GH

    B -->|JPA| P[(PostgreSQL 16)]
    P --> V[(pgvector + hstore)]
    B --> G[Google GenAI]

    subgraph Docker["Local infrastructure"]
        P
        V
    end

    subgraph Frontend["Browser application"]
        C
    end

    subgraph Backend["Spring application"]
        B
    end
```

### Request flow

```mermaid
sequenceDiagram
    actor User
    participant Web as Next.js
    participant API as Spring Boot
    participant GitHub
    participant DB as PostgreSQL

    User->>Web: Open DevPilot
    Web->>API: GET /api/auth/me
    API-->>Web: 401 or authenticated user

    alt Not signed in
        User->>Web: Continue with GitHub
        Web->>GitHub: OAuth2 authorization
        GitHub-->>API: OAuth callback
        API->>DB: Create or update user
        API-->>Web: Redirect to /auth/callback
    end

    Web->>API: GET /api/repos?refresh=true
    API->>GitHub: List accessible repositories
    GitHub-->>API: Repository data
    API->>DB: Upsert repositories
    API-->>Web: Repository dashboard data
```

---

## What Works Today

| Area | Available behavior |
| --- | --- |
| Authentication | GitHub OAuth2 login, session cookie, logout, current-user lookup |
| Repository sync | Fetches accessible GitHub repositories and stores them per user |
| Repository dashboard | Lists repository name, language, visibility, description, and status |
| Indexing state | Creates/updates the indexing lifecycle state and exposes progress counters |
| Data persistence | Stores users and repositories with JPA and PostgreSQL |
| Security | Protected `/api/**` routes, CORS configuration, and encrypted GitHub tokens |

> [!NOTE]
> Repository indexing is represented by application state and status APIs. The repository content-fetching and vector-generation pipeline can be extended through the existing Gemini, pgvector, and Spring AI configuration.

---

## Feature Map

```mermaid
mindmap
  root((DevPilot))
    Authentication
      GitHub OAuth2
      HTTP-only session
      Current user
      Logout
    Repository Workspace
      GitHub repository sync
      Stored repository view
      Language metadata
      Private/public state
      Indexing status
    Backend
      Spring Security
      Spring Data JPA
      REST API
      Token encryption
      GitHub rate limiter
    AI Foundation
      Gemini chat model
      Gemini embeddings
      pgvector extensions
      PostgreSQL storage
    Frontend
      Next.js App Router
      React Query
      Responsive dashboard
      Light/dark theme
```

---

## Technology

| Layer | Choice | Responsibility |
| --- | --- | --- |
| Web | Next.js 16 / React 19 | Routing, server/client rendering, and interactive dashboard |
| Styling | Tailwind CSS 4 / shadcn-style UI | Responsive, themeable interface |
| State | TanStack React Query | API caching, loading, errors, and refresh behavior |
| API | Spring Boot 4.2.1 | REST endpoints, OAuth2, security, and service orchestration |
| Identity | Spring Security OAuth2 | GitHub login and authenticated sessions |
| Persistence | Spring Data JPA / PostgreSQL 16 | Users, repositories, metadata, and indexing state |
| AI | Spring AI 2.1.0 / Google GenAI | Chat and embedding integration |
| Vector foundation | pgvector / hstore / uuid-ossp | Database extensions for future code embeddings |
| Build | Maven Wrapper / npm | Reproducible backend and frontend development |

---

## Repository Structure

```text
DevPilot/
├── backend/
│   └── src/main/
│       ├── java/DevPilot/backend/
│       │   ├── config/         # CORS, OAuth success, and encryption
│       │   ├── controllers/    # Auth and repository endpoints
│       │   ├── dto/            # Typed API response models
│       │   ├── entity/         # JPA domain models
│       │   ├── repository/     # Spring Data repositories
│       │   ├── security/       # Principal and OAuth2 integration
│       │   └── services/       # GitHub API and repository orchestration
│       └── resources/
│           └── application.properties
├── client/
│   ├── app/                    # App Router pages
│   ├── components/             # Dashboard and reusable UI
│   ├── hooks/                  # Auth, repository, and mobile hooks
│   ├── lib/                    # API client and utilities
│   └── public/                 # Static assets
├── docker/postgres/
│   └── init-extensions.sql     # pgvector, hstore, and UUID setup
└── docker-compose.yml           # Local PostgreSQL service
```

---

## Quick Start

### Prerequisites

- Java **25**
- Node.js **20+**
- npm
- Docker Desktop or Docker Engine
- A GitHub OAuth2 application
- A Google Gemini API key

### 1. Create the GitHub OAuth app

Create an OAuth app at GitHub and configure:

| Setting | Local value |
| --- | --- |
| Homepage URL | `http://localhost:3000` |
| Authorization callback URL | `http://localhost:8080/login/oauth2/code/github` |

Save the generated client ID and client secret.

### 2. Configure the backend

PowerShell:

```powershell
$env:GITHUB_CLIENT_ID="<github-client-id>"
$env:GITHUB_CLIENT_SECRET="<github-client-secret>"
$env:GEMINI_API_KEY="<gemini-api-key>"
$env:TOKEN_ENCRYPTOR_PASSWORD="<long-random-password>"
$env:TOKEN_ENCRYPTOR_SALT="<32-character-hex-salt>"
```

For a one-time random hexadecimal salt:

```powershell
-join ((1..16) | ForEach-Object { '{0:X2}' -f (Get-Random -Max 256) })
```

> [!WARNING]
> Store stable encryption values outside source control. Changing the password or salt may make previously encrypted GitHub access tokens unreadable.

### 3. Start PostgreSQL

From the repository root:

```powershell
docker compose up -d postgres
docker compose ps
```

The database is available at `localhost:5433` with this default connection:

```text
jdbc:postgresql://localhost:5433/devpilot
```

### 4. Start the backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

API: **http://localhost:8080**

### 5. Start the frontend

Open another terminal:

```powershell
cd client
npm install
npm run dev
```

Frontend: **http://localhost:3000**

### 6. Sign in

Open the frontend, choose **Continue with GitHub**, approve the OAuth app, and return to the DevPilot dashboard.

---

## Configuration Reference

### Backend environment

| Variable | Default | Required | Purpose |
| --- | --- | --- | --- |
| `GITHUB_CLIENT_ID` | empty | Yes | GitHub OAuth2 client ID |
| `GITHUB_CLIENT_SECRET` | empty | Yes | GitHub OAuth2 client secret |
| `GEMINI_API_KEY` | none | Yes | Gemini chat and embedding API key |
| `TOKEN_ENCRYPTOR_PASSWORD` | none | Yes | GitHub token encryption password |
| `TOKEN_ENCRYPTOR_SALT` | none | Yes | Hexadecimal Spring encryptor salt |
| `DB_URL` | `jdbc:postgresql://localhost:5433/devpilot` | No | PostgreSQL JDBC URL |
| `DB_USERNAME` | `postgres` | No | Database username |
| `DB_PASSWORD` | `postgres` | No | Database password |
| `FRONTEND_URL` | `http://localhost:3000` | No | OAuth redirect base URL |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` | No | Comma-separated CORS origins |

### Frontend environment

Create `client/.env.local`:

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

The client falls back to `http://localhost:8080` when no override is provided.

---

## API Surface

Most `/api/**` routes require an authenticated Spring session.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/auth/login-url` | Returns the local GitHub OAuth2 URL |
| `GET` | `/api/auth/me` | Returns the current authenticated user |
| `POST` | `/api/auth/logout` | Invalidates the session and clears the auth cookie |
| `GET` | `/api/repos?refresh=true` | Syncs accessible repositories from GitHub |
| `GET` | `/api/repos?refresh=false` | Lists repositories already stored by the backend |
| `GET` | `/api/repos/{id}` | Returns an owned repository |
| `GET` | `/api/repos/{id}/status` | Returns indexing status and counters |
| `POST` | `/api/repos/{id}/index` | Starts the repository indexing lifecycle |

OAuth entry point:

```text
http://localhost:8080/oauth2/authorization/github
```

---

## Frontend Routes

| Route | Purpose |
| --- | --- |
| `/` | Product landing page |
| `/login` | GitHub sign-in experience |
| `/auth/callback` | OAuth completion destination |
| `/dashboard` | Repository dashboard |
| `/dashboard/overview` | Repository overview |

---

## Development Commands

### Frontend

```powershell
cd client
npm run dev      # Development server
npm run lint     # ESLint
npm run build    # Production build
npm run start    # Production server
```

### Backend

```powershell
cd backend
.\mvnw.cmd test               # H2-backed context test suite
.\mvnw.cmd spring-boot:run    # Development server
.\mvnw.cmd package            # Build executable JAR
```

### Database

```powershell
docker compose up -d postgres
docker compose logs -f postgres
docker compose down
docker compose down -v   # Stop and remove the persisted database volume
```

---

## Security Model

```mermaid
flowchart TB
    Browser -->|SameSite=Lax cookie| Security
    Security -->|Session principal| API
    API -->|Owned by user ID| Repository
    API -->|Decrypt only for GitHub calls| Token

    GitHub[GitHub OAuth] -->|Encrypted access token| Token[(Encrypted token)]
    Security[Spring Security] --> CORS
    CORS -->|Allow configured origins| Browser
```

- Session cookies are HTTP-only and use `SameSite=Lax`.
- `/api/**` routes require authentication.
- CORS is restricted to configured origins.
- GitHub access tokens are encrypted before database storage.
- OAuth callback and failure targets are configurable.
- Secrets are supplied through environment variables, not committed files.

---

## Troubleshooting

<details>
<summary><strong>PostgreSQL refuses the backend connection</strong></summary>

```powershell
docker compose up -d postgres
docker compose ps
docker compose logs postgres
```

Confirm that port `5433` is not occupied and that `DB_URL` points to the running database.

</details>

<details>
<summary><strong>GitHub OAuth callback fails</strong></summary>

Verify:

1. The callback URL is exactly `http://localhost:8080/login/oauth2/code/github`.
2. `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` are set in the backend process.
3. `FRONTEND_URL` matches `http://localhost:3000`.

</details>

<details>
<summary><strong>The frontend reports repeated 401 responses</strong></summary>

Check that:

- The user completed GitHub sign-in.
- `NEXT_PUBLIC_API_BASE_URL` points to port `8080`.
- `CORS_ALLOWED_ORIGINS` includes `http://localhost:3000`.
- Browser credentials are allowed in the API request.

</details>

<details>
<summary><strong>The backend fails during startup</strong></summary>

Ensure `GEMINI_API_KEY`, `TOKEN_ENCRYPTOR_PASSWORD`, and `TOKEN_ENCRYPTOR_SALT` are available to the Java process. PostgreSQL must be reachable unless the datasource is overridden.

</details>

---

## Product Direction

The foundation is ready for the complete code-understanding experience:

- [ ] Clone or read repository files through GitHub APIs
- [ ] Detect relevant files and generate source-aware chunks
- [ ] Store embeddings in pgvector
- [ ] Add semantic repository search
- [ ] Provide grounded chat over retrieved code context
- [ ] Stream indexing progress and indexing results
- [ ] Add repository-scoped conversations
- [ ] Expand automated integration coverage

---

## Contributing

1. Create a focused feature branch.
2. Follow the existing Spring package boundaries and Next.js App Router structure.
3. Keep API and UI changes type-safe and backward-compatible.
4. Add or update tests for behavior changes.
5. Run the relevant frontend and backend validation commands.
6. Open a pull request with a clear summary and verification notes.

## License

License information is not currently included in this repository.
