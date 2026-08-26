# Subash Dada Gym

Monorepo for the public marketing site and the logged-in gym app.

## Structure

```text
apps/
  website/   # Public marketing (Next.js) — port 3000
  webapp/    # Member + trainer + admin portal (Next.js) — port 3001
  api/       # Simple Express API — port 4000
packages/
  types/     # Shared TypeScript types
  ui/        # Shared brand styles + Button
  config/    # Shared TypeScript base config
```

Kept simple on purpose: **npm workspaces**, **Next.js**, and **Express**. No Turborepo, Nest, or tRPC.

The marketing homepage (`apps/website`) is a **flagship scroll/WebGL showroom**:
Lenis + GSAP ScrollTrigger, R3F PBR equipment, material switcher, exploded view,
HUD overlays, and adaptive postprocessing via `PerformanceMonitor`.


## Domains (production)

| App | Domain | Who |
|---|---|---|
| `website` | `www.yourgym.com` | Public visitors |
| `webapp` | `app.yourgym.com` | Logged-in members / trainers / admins |
| `api` | `api.yourgym.com` | Called by website + webapp |

Marketing CTAs (`Join` / `Log in`) point at `app.yourgym.com/login`. After login, middleware sends the user to `/member`, `/trainer`, or `/admin` based on role.

## Local setup

```bash
npm install

# three terminals (or run separately)
npm run dev:api
npm run dev:website
npm run dev:webapp
```

- Website: http://localhost:3000  
- Webapp: http://localhost:3001  
- API: http://localhost:4000  

Copy `.env.example` in each app if you change ports.

### Demo logins

| Email | Role |
|---|---|
| `member@gym.local` | member |
| `trainer@gym.local` | trainer |
| `admin@gym.local` | admin |

No password in this scaffold — email only for local demos.

## Auth model

One webapp, three roles. `apps/webapp/src/middleware.ts` blocks routes the role cannot use. Session is a simple httpOnly cookie set by `/api/login` after the Express `/auth/login` check.
