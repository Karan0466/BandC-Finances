# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

- **B&C Handyman App** (`artifacts/bnc-app`) — React + Vite web dashboard for managing transactions
- **B&C Handyman Mobile** (`artifacts/bnc-mobile`) — Expo React Native mobile app
- **API Server** (`artifacts/api-server`) — Express 5 REST API at `/api`
- **Canvas** (`artifacts/mockup-sandbox`) — Design mockup sandbox

## Database Schema

- `transactions` table — stores all financial transactions (shared between web and mobile)
  - Fields: `id` (text PK), `type` (income/expense), `amount` (numeric), `description`, `category`, `date`, `created_at`

## API Endpoints

- `GET /api/healthz` — health check
- `GET /api/transactions` — list all transactions
- `POST /api/transactions` — create a transaction
- `DELETE /api/transactions/:id` — delete a transaction

## Data Architecture

Both the web dashboard and mobile app read/write to the same PostgreSQL database through the shared API server. The `@workspace/api-client-react` package provides auto-generated React Query hooks from the OpenAPI spec.
