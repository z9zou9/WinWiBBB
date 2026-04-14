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

## Artifacts

### SnapInvoice (mobile - Expo)
- **Path**: `artifacts/snap-invoice/`
- **Preview**: `/` (root)
- **Description**: Full-featured Arabic-first mobile invoice app
- **Features**:
  - Arabic RTL as default, with French and English support
  - 5-tab navigation: Dashboard, Customers, Products, Invoices, Settings
  - Customer CRUD, Product CRUD with photo support
  - Invoice creation with customer selection (bottom sheet) and product selection
  - Quantity stepper with animations
  - Receipt-style French invoice output
  - Invoice sharing (text/WhatsApp), copy-to-clipboard
  - Dark mode support (full dark theme)
  - Local persistence with AsyncStorage (offline-first)
  - Currency switcher (DA default), invoice language setting
  - Smooth Reanimated animations throughout
- **State**: Context providers (Language, Settings, Customers, Products, Invoices)
- **Storage**: AsyncStorage (no backend needed)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/snap-invoice run dev` — run SnapInvoice Expo app

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
