# AGENTS.md — `rahuldhole.com`

Portfolio & technical blog built with **Nuxt 4**, `@nuxt/content` v3, `@nuxt/ui` v4, Tailwind CSS v4, `nuxt-og-image`, `@nuxtjs/sitemap`, and `@nuxtjs/robots` (deployed to Cloudflare Pages).

## Design Standards
Read `.agent/skills/rahuldhole-design-system/SKILL.md` before creating or editing any page, layout, or UI component — it is the single source of truth for Design 1 tokens, real-asset rules, Gist micro apps, and social handle scoping.

## Non-Negotiable Constraints
- Do NOT rename or delete files in `content/blog/` or `content/projects/`.
- Do NOT break `redirects.ts`, `server/routes/rss.xml.ts`, `app/pages/blog/[slug].vue`, `app/pages/privacy.vue`, `app/pages/terms.vue`, `app/pages/login.vue`, or `app/pages/signup.vue`.
- Keep `useSeoMeta(...)` on every page, `canonical` + JSON-LD in `app/app.vue`, and `defineOgImage`/`BlogPosting` JSON-LD on blog posts.

## Commands
- `pnpm typecheck` — must pass with 0 errors.
- `pnpm build` — production build & prerender (Cloudflare Pages preset).
- `pnpm dev` — local dev server (use `pnpm dev:tunnel` only when explicitly needing a public tunnel).
- If `@nuxt/content` reports `no such table` in dev after branch changes or builds: `rm -rf .nuxt .data && pnpm dev`.
