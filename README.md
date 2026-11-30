# Closr

**AI-powered sales assistant that helps reps prepare for calls, handle objections and follow up, with culture-aware suggestions for 8 countries.**

Built with **Nuxt 3 · Vue 3 · TypeScript · Supabase · Stripe · Claude API · Tailwind CSS**

---

## Features

| Tool | What it does |
|---|---|
| 🎯 **Call Prep** | Enter the client's name, industry and country; get cultural tips, likely objections and opening lines. |
| 🛡️ **Objection Handler** | Generates culturally appropriate responses to objections like "too expensive" or "no budget right now". |
| 📩 **Follow-up Writer** | Writes a personalized follow-up email or WhatsApp message in the right tone after a call. |
| 📋 **Deals** | Simple deal tracking for ongoing opportunities. |
| 📊 **Stats** | Usage and performance dashboard. |

**Plans:** Free (10 uses per tool per month, Türkiye culture mode, up to 5 deals) and Pro ($29/mo: unlimited usage, all 8 culture modes, unlimited deals, dashboard).

## Tech highlights

- **Nuxt 3 full-stack:** pages, layouts, composables (`useAuth`, `useClaude`, `useUsage`) and server API routes in one codebase
- **Auth & data:** Supabase Auth with route middleware; Postgres schema in `supabase/migrations`
- **Server-side AI calls:** Claude API is called only from `server/api/claude.post.ts`, so the API key never reaches the browser. Requests are authenticated and rate-limited per user and per plan
- **Payments:** Stripe Checkout + webhook with signature verification to upgrade users to Pro
- **UI:** Tailwind CSS, reusable components (`OutputBlock`, `UsageBadge`, `CountryStrip`)

## Project structure

```
components/      Reusable UI components
composables/     useAuth, useClaude, useUsage
layouts/         default (marketing) and app (dashboard) layouts
middleware/      auth route guard
pages/           landing, pricing, login and app/* tools
server/api/      claude, usage, stripe/checkout, stripe/webhook
supabase/        database migrations
```

## Getting started

**Requirements:** Node.js 18+, a Supabase project, a Stripe account (test mode) and an Anthropic API key.

```bash
git clone https://github.com/serkaneken/closr.git
cd closr
npm install
cp .env.example .env   # fill in your keys
```

Add one more variable to `.env` for the Stripe webhook:

```
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
```

Run the SQL in `supabase/migrations/001_init.sql` in your Supabase project, then:

```bash
npm run dev            # http://localhost:3000
```

To test payments locally, forward Stripe events to the webhook:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Author

**Serkan Eken**, Frontend & Mobile Developer
[LinkedIn](https://www.linkedin.com/in/serkaneken/) · [Website](https://serkaneken.github.io/hello/)
