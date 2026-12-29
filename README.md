# Shipping Labs (marketing site)

Monorepo for **shipping-labs.in** — React Router web app, PocketBase, and catalog data.

## Studio intent (read this first)

**[docs/SHIPPING-LABS-STUDIO-INTENT.md](docs/SHIPPING-LABS-STUDIO-INTENT.md)** — what Shipping Labs is, voice and copy rules, live vs archived pages, and how flagship service experiences are built.

**[docs/MESSAGING-AUDIT.md](docs/MESSAGING-AUDIT.md)** — where delivery language (scope, repo, SLA) appears on the site and what to say instead (outcomes first).

## Quick start

```bash
cd apps/web
npm run dev
```

Default local URL: `http://localhost:3000` (use Node 22).

## Deploy

Production deploys from the **`develop`** branch (e.g. Hostinger pull from GitHub).

## Legacy prompts

Historical page-generation prompts live under `prompts/` and `shipping-labs-hostinger-prompt-parts/`; **studio intent in `docs/` overrides** them when they conflict with the current live site.