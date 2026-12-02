# LaunchKit Next — website starter

A minimal Next.js 16 website that uses **LaunchKit** as its CMS and customer API.

| Part | Repo |
|---|---|
| Frontend: this website starter | `dhina-tech-launchkit-next` |
| Backend: LaunchKit admin panel + API | [`dhina-tech-launchkit-l13`](https://github.com/v-IJU/dhina-tech-launchkit-l13), see its **HEADLESS.md** |

Staff edit everything in the LaunchKit admin panel; this site shows it and refreshes within seconds of a save.

**Website chat:** when it's switched on in LaunchKit (Integrations › Website chat), the chat bubble
loads automatically (`/chat-widget.js` from LaunchKit). Chats become tickets there. It needs this site
in LaunchKit's `CORS_ALLOWED_ORIGINS`.

**Included:** CMS pages (all 12 page-builder blocks), blog (list, search, tags, categories, post page,
related posts), header and footer menus, contact form, newsletter, language switcher, SEO (titles,
Open Graph, JSON-LD, sitemap.xml, robots.txt), customer accounts (register, sign in with two-factor,
forgot and reset password, email confirmation, profile, password, two-factor setup, addresses, delete account),
on-demand revalidation webhook, Docker and Amplify configs.

Stack: Next.js 16 (App Router, server components, server actions, `proxy.ts`), React 19,
Tailwind CSS 4, TypeScript. No UI library and no state library.

---

## 1. Run it locally

```bash
cp .env.example .env.local      # set LAUNCHKIT_URL and LAUNCHKIT_KEY
npm install
npm run dev                     # http://localhost:3000
```

LaunchKit `.env` (the backend) needs matching values:

```dotenv
FRONTEND_URL=http://localhost:3000
FRONTEND_REVALIDATE_URL=http://host.docker.internal:3000/api/revalidate   # LaunchKit in Docker
# FRONTEND_REVALIDATE_URL=http://localhost:3000/api/revalidate            # LaunchKit NOT in Docker
FRONTEND_REVALIDATE_SECRET=<same as LAUNCHKIT_KEY>
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

Then reload it from the LaunchKit folder:
`docker compose exec app php artisan config:clear && docker compose exec app php artisan horizon:terminate`.
Empty site? Run `php artisan db:seed --class="Database\Seeders\DemoContentSeeder"`.

Why `host.docker.internal`: inside a container, `localhost` is the container itself. LaunchKit in
Docker reaches this app on your PC through `host.docker.internal`. With `localhost`, the error log shows
`cURL error 7: Failed to connect to localhost port 3000`.

**`LAUNCHKIT_KEY`** is one random value (`openssl rand -hex 32`) that must match LaunchKit's
`FRONTEND_REVALIDATE_SECRET`. It (1) proves revalidate calls come from LaunchKit and (2) lets this server
skip LaunchKit's 120/min rate limit. Server-side only: never prefix it with `NEXT_PUBLIC_`.

| `.env.local` | What it does |
|---|---|
| `LAUNCHKIT_URL` | LaunchKit address used by this server (e.g. `https://api.client.com`) |
| `LAUNCHKIT_KEY` | Shared secret: checks LaunchKit's revalidate calls, and sends `X-Frontend-Key` so this server isn't rate-limited |
| `NEXT_PUBLIC_LAUNCHKIT_URL` | LaunchKit address used by the visitor's browser (contact form, newsletter). Usually the same as `LAUNCHKIT_URL` |
| `SITE_URL` | This site's public address (sitemap, canonical links) |
| `NO_INDEX=true` | Optional. Blocks search engines on staging or preview deploys |

---

## 2. How it works

```
app/
  [[...slug]]/page.tsx        every LaunchKit page: "/" = home, "/about" = slug about
  blog/…                      /blog, /blog/[slug], /blog/category/[slug]
  (auth)/…                    /login /register /forgot-password /reset-password
  account/…                   /account (+ profile, addresses, password & security)
  api/revalidate/route.ts     webhook LaunchKit calls after a save
  sitemap.ts  robots.ts       SEO
components/
  blocks/                     one component per page-builder block (index.tsx maps type → component)
  layout/ blog/ forms/ account/ auth/ ui/
lib/
  content.ts                  Content API (cached with tags)
  shop.ts                     Customer API (token from the httpOnly cookie, never cached)
  session.ts                  the token cookie
actions/                      server actions: auth.ts, account.ts
proxy.ts                      /account needs a token cookie; signed-in users skip /login
```

**Content and caching.** `lib/content.ts` fetches with `next: { tags: ['content', 'page:about'] }`.
When staff save, LaunchKit POSTs `{"tags": ["pages", "page:about", "content"]}` to `/api/revalidate`,
and only those responses are fetched again (`revalidateTag(tag, { expire: 0 })`). There is also a
safety net: everything is re-checked hourly (`CACHE_SECONDS` in `lib/config.ts`).

**Pages render per request.** Pages are server-rendered on each request because they read the
language cookie and the sign-in cookie for the header. The data comes from the tag cache, so this is fast.
The build never needs LaunchKit to be online.

**Auth.** Server actions call `/api/v1/shop/auth/token` and store the token in an **httpOnly,
SameSite=Lax** cookie (`lk_token`). Browser JavaScript never sees it. Server components call
LaunchKit with `Authorization: Bearer …`. If the token has expired, the visitor goes to
`/auth/expired`, which clears the cookie and opens `/login?expired=1`. Sign-in passes the
visitor's IP (`X-Forwarded-For`), so LaunchKit's 5-attempts-per-minute limit counts per visitor.

**Forms.** The contact and newsletter forms post from the browser straight to LaunchKit. That way
the 5-per-minute limit counts per visitor. It needs CORS, so add this site to `CORS_ALLOWED_ORIGINS`.

**Emails.** When LaunchKit's `FRONTEND_URL` is set, its emails link here:
- reset password → `/reset-password?token=…&email=…`
- welcome → `/account`
- email confirmation → LaunchKit checks the signed link, then redirects to `/account?verified=1`

---

## 3. Customise

| Change | Where |
|---|---|
| Colours | Brand colour comes from LaunchKit → Settings → Branding (`--brand`). Everything else: `app/globals.css` |
| Fonts | `globals.css` `--font-sans` (system fonts). Google font: `next/font/google` in `app/layout.tsx` |
| A block's design | `components/blocks/<Type>Block.tsx` |
| New block type | Add it in LaunchKit (`BlockRegistry` + `ContentBlocks` if it shows other content), then a component in `components/blocks/` and one line in `components/blocks/index.tsx` |
| A page built in code | `app/pricing/page.tsx`. Routes in code take priority over CMS pages |
| New content type (e.g. products) | LaunchKit: model `toContent()` + `Routes/content.php` (HEADLESS.md §7). Here: a getter in `lib/content.ts` with its tag, then a page |
| Header and footer | `components/layout/` (menus come from LaunchKit → Menus) |
| Icons | `components/ui/Icon.tsx` (inline SVG). Services store Bootstrap icon names: add `bootstrap-icons` to show them |
| Images | Plain `<img loading="lazy">`, because CMS images can come from any host. To use `next/image`: add your API and S3/CloudFront hosts to `images.remotePatterns` |

Don't add `app/loading.tsx` at the root. A loading screen starts streaming before the page knows
whether it exists, so missing pages would answer 200 instead of 404. Put loading screens inside
`<Suspense>` lower down instead.

HTML from the CMS (rich text, posts, FAQ answers) is sanitised by LaunchKit (HTMLPurifier) when it
is saved, so `dangerouslySetInnerHTML` is safe here. Never use it for text typed by visitors.

---

## 4. Deploy

**AWS Amplify (SSR)**
1. Connect the repo. `amplify.yml` is included.
2. Set the environment variables from `.env.example`.
3. Add the domain `client.com`.
4. In LaunchKit's production `.env`, set `FRONTEND_URL`, `FRONTEND_REVALIDATE_URL=https://client.com/api/revalidate`,
   the same secret, and `CORS_ALLOWED_ORIGINS=https://client.com,https://www.client.com`.
5. After go-live, turn on LaunchKit → Settings → Headless → redirect.

**Docker / EC2**: `docker build -t client-web . && docker run -p 3000:3000 --env-file .env.production client-web`.
Put it behind nginx with HTTPS, and pass `X-Forwarded-For`.

**Vercel**: import the repo and set the same environment variables.

Staging: point `LAUNCHKIT_URL` at the staging API and set `NO_INDEX=true`.

---

## 5. Test the revalidation

Run in production mode, because `npm run dev` doesn't cache like production does:

```bash
npm run build && npm start
```

1. Webhook and secret: `curl -X POST http://localhost:3000/api/revalidate -H "X-Revalidate-Secret: $LAUNCHKIT_KEY" -H "Content-Type: application/json" -d '{"tags":["content"]}'`
   returns `{"revalidated":["content"],…}`. A wrong secret returns 401.
2. Docker can reach this app (from the LaunchKit folder):
   `docker compose exec app curl -s -X POST http://host.docker.internal:3000/api/revalidate -H "X-Revalidate-Secret: <key>" -H "Content-Type: application/json" -d '{"tags":["content"]}'`
3. Change the home hero heading in LaunchKit → Pages and save. About 5 s later LaunchKit Horizon shows a
   completed `RevalidateFrontend` job, and refreshing `localhost:3000` shows the new heading.
4. To see the calls arrive, add `console.log('[revalidate]', tags);` in `app/api/revalidate/route.ts`.

How it fits together: `lib/content.ts` caches each answer with tags (`page:about`, `blog`…). LaunchKit's
models declare the same tags (`contentTags()`), and after a save LaunchKit POSTs them here. Then
`revalidateTag(tag, { expire: 0 })` expires just those answers, and the next visitor gets fresh data.
Full backend side: LaunchKit HEADLESS.md §8.

## 6. Checklist and troubleshooting

```bash
npm run typecheck && npm run lint && npm run build
curl -X POST http://localhost:3000/api/revalidate -H "X-Revalidate-Secret: $LAUNCHKIT_KEY" \
  -H "Content-Type: application/json" -d '{"tags":["content"]}'      # → {"revalidated":["content"]}
```

| Problem | Fix |
|---|---|
| No styles (huge icons, plain text) | Keep this project in its own folder, not inside another git repo; delete `.next`, restart |
| Console: "hydration … attributes didn't match" on inputs | A browser extension (password manager) edits inputs; check in Incognito. Harmless |
| "The content server is not reachable" | `LAUNCHKIT_URL` is wrong, or LaunchKit is down |
| Contact form: "Could not send" plus a CORS error in the console | Add this site's exact origin to LaunchKit `CORS_ALLOWED_ORIGINS`, then run `config:clear` |
| `cURL error 7 … localhost port 3000` in LaunchKit | LaunchKit is in Docker: use `http://host.docker.internal:3000/api/revalidate` |
| Saves show only after `npm run dev` restarts / never in dev | Test with `npm run build && npm start` |
| Saves in the admin don't show here | Check LaunchKit Horizon → `RevalidateFrontend` jobs. A 401 means the secrets differ. Also check that `FRONTEND_REVALIDATE_URL` can reach this site |
| 429 errors in server logs | `LAUNCHKIT_KEY` is missing or differs from `FRONTEND_REVALIDATE_SECRET` |
| Reset email opens the LaunchKit page | `FRONTEND_URL` isn't set in LaunchKit |
| Sign-in or account pages show 404 | Customer accounts are off: LaunchKit → Settings → Customers |
| Addresses page asks to confirm email | LaunchKit requires a confirmed email (Settings → Customers) |
