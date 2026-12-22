# Cake Shop

A responsive website for a small cake business: a public gallery, guest enquiries, and an
admin area for managing cakes and photos. Built as a learning project with React,
TypeScript, Tailwind CSS, and Supabase.

## Current status

- Vite + React + TypeScript + Tailwind CSS scaffold
- Rustic & Artisan Bakehouse palette (`#F3E9DA`, `#7B4B2A`, `#5E6B3A`, `#2E2A26`)
- Responsive site shell, home, gallery, about, and enquiry placeholder pages
- Placeholder cake catalogue and illustrations (no Supabase connection yet)
- Secret scanning pre-commit hook and GitHub Actions workflow

## Getting started

Requirements: Node.js LTS and npm (the project was set up with Node 26).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

### Environment variables

Copy `.env.example` to `.env.local` and fill in your Supabase project values:

```bash
cp .env.example .env.local
```

`VITE_` variables are embedded in the browser bundle and are public. Never put a
Supabase `service_role` key, SMTP password, or other private credential in a `VITE_`
variable. Security for browser-visible Supabase keys depends on Row Level Security.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check and build for production
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build

## Secret scanning

This repository uses a local gitleaks pre-commit hook and a GitHub Actions gitleaks
workflow. After cloning, enable the hook:

```bash
git config core.hooksPath .githooks
```

The hook requires `gitleaks` to be installed and fails closed if it is missing. The hook
can still be bypassed with `git commit --no-verify`, so keep GitHub secret scanning and
push protection enabled as the backstop.

## Planned architecture

- **Frontend:** Vite, React, TypeScript, React Router, Tailwind CSS
- **Backend:** Supabase Postgres, Storage, Auth, Row Level Security
- **Auth:** customers use Google OAuth; admins use pre-created magic-link accounts
- **Roles:** one owner and three editors in `admin_users`
- **Data:** `cakes`, `cake_images`, `enquiries` (guest or customer-linked), `admin_users`,
  and minimal `profiles`
- **Deferred:** customer preferences, full checkout/payments, order line items, and a
  claim flow for guest enquiries

Architecture and progress notes are maintained privately outside this repository.
