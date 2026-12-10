# SEO and Ranking Tracking System

## About the Project
A final Software Engineering project at Azrieli College
of Engineering, developed in collaboration with AIOS.

The project aims to develop a centralized system for
monitoring and analyzing website SEO performance.

## Project Team
- Ahmed Bakri
- Bahaa Aqel
  
## Academic Supervisor
- Dr. Noa Cohen

## Planned Technologies
- React
- Node.js
- TypeScript
- PostgreSQL

## Project Management
GitHub Issues is used to document tasks, meetings,
and project progress.

## Project Status
Currently in the planning and development stage.

## Local development

Use Node.js 22.18+ within the Node 22 line, or Node.js 24 or newer,
and pnpm 11.25.0 as pinned in `package.json`. To install the pinned pnpm
version if it is missing, run `npm install --global pnpm@11.25.0`.

Run these commands from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Open the local URL printed by Vite for the React client. The Node.js API
listens at `http://127.0.0.1:3001`. Its `GET /health` endpoint returns
`{"status":"ok"}`. Use `pnpm run dev:client` or `pnpm run dev:server`
to start either application individually.

### Workspace layout

- `client/` (`aios-seo-client`) contains the React and Vite frontend.
- `server/` (`@aios/server`) contains the Node.js API and depends on the shared workspace package.
- `packages/shared/` (`@aios/shared`) contains shared types and functions.

To add a dependency to a workspace, use its package name. For example,
`pnpm --filter aios-seo-client add <package>` adds a client dependency.
Add `-D` for a development dependency. Commit the affected manifest and
the root `pnpm-lock.yaml` together.

### Build and validation

```sh
pnpm run build
pnpm run lint
pnpm run typecheck
pnpm run format:check
```

There is no automated test script yet. For a smoke check after building,
start the API with `pnpm run start:server` and request `GET /health`.
In another terminal, run `pnpm --filter aios-seo-client run preview`
and open the URL Vite prints to preview the built client.

### Environment

The client and health endpoint require no environment variables.
`.env.example` documents `SEO_API_KEY` for future server use. Keep real
credentials in local environment configuration and out of `VITE_*` variables.
