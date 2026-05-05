# Workspace

## Overview

pnpm workspace monorepo using TypeScript. This is the **Juggl backend** — a voice-first task manager for busy parents (iOS app). The backend powers auth, task sync, and partner sharing for the Juggl iOS app (github.com/nocito21/Juggl).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: JWT (jsonwebtoken + bcryptjs)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (ESM bundle)
- **Logging**: pino + pino-http

## Project Purpose

Backend API server for the Juggl iOS app:
- User accounts (signup/signin with email + password)
- Task sync — upload local tasks, receive merged result including partner tasks
- Partner linking — link two accounts by email, accept invitations, share tasks

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## API Endpoints

All routes are under `/api`:
- `GET  /healthz` — health check
- `POST /auth/signup` — create account (email, password, name)
- `POST /auth/signin` — sign in, returns JWT (90 day expiry)
- `POST /auth/signout` — sign out
- `GET  /auth/me` — current user profile
- `GET  /tasks` — list authenticated user's tasks
- `POST /tasks` — create a task
- `POST /tasks/sync` — bulk sync (upsert all local tasks, return merged + partner tasks)
- `PATCH /tasks/:id` — update a task
- `DELETE /tasks/:id` — delete a task
- `GET  /partner/status` — current partnership status
- `POST /partner/link` — invite partner by email
- `POST /partner/accept` — accept partnership invitation
- `GET  /partner/tasks` — fetch partner's tasks

## Database Schema

Tables in `lib/db/src/schema/`:
- `users` — id (uuid), email (unique), password_hash, name, emoji, phone
- `tasks` — id (uuid), user_id (FK), text, role, due_date, is_done, reminder_level, recurrence, notify_others, location, notes, created/completed/updated timestamps
- `partnerships` — id (uuid), user_id, partner_id, status (pending/accepted), unique(user_id, partner_id)

## iOS App Integration

The iOS app (Swift/SwiftUI) connects to this API via `JugglAPIService.swift`. The base URL is in `JugglConstants.API.baseURL` in `Constants.swift`. After deploying, update that URL to the production `.replit.app` domain.

## Auth

JWT tokens are signed with the `JWT_SECRET` environment variable (auto-generated on setup, stored as a Replit shared env var). Tokens expire in 90 days. Bearer token in `Authorization` header.

## Important Notes

- Codegen script in `lib/api-spec/package.json` patches `lib/api-zod/src/index.ts` after Orval runs (Orval generates a stale barrel otherwise)
- `@replit/connectors-sdk` is installed at workspace root for GitHub integration
- See `pnpm-workspace` skill for workspace structure details
