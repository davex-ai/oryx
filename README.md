# Oryx

A self-hosted link-in-bio page. Free, no tiers, your own database.

## Stack

- Next.js (App Router) — frontend + API routes
- MongoDB Atlas via Mongoose — data storage
- trustlyx — auth (email/password + Google/GitHub OAuth), your own npm package
- Cloudinary — photo/video/wallpaper storage
- Unsplash API — searchable stock photo backgrounds

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Fill in `.env.local`:

| Variable | Required | Notes |
|---|---|---|
| `MONGODB_URI` | Yes | Atlas connection string |
| `JWT_SECRET`, `REFRESH_SECRET` | Yes | Generate with `openssl rand -base64 32` |
| `APP_URL` | Yes | e.g. `http://localhost:3000` in dev |
| `CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET` | Yes | From Cloudinary dashboard |
| `GOOGLE_CLIENT_ID/SECRET` | No | Leave blank to disable Google OAuth |
| `GITHUB_CLIENT_ID/SECRET` | No | Leave blank to disable GitHub OAuth |
| `SMTP_HOST/PORT/USER/PASS` | No | Works with Brevo's SMTP relay (`smtp-relay.brevo.com`, port 587) — no verified sending domain required, unlike Resend. Leave blank and verification/magic-link emails just log to console instead of sending. |
| `UNSPLASH_ACCESS_KEY` | No | Get one free at unsplash.com/developers. Without it, the Unsplash search tab in the background picker just returns an error and the rest of the app works fine. |
| `FOUNDER_USER_ID` | No | See "Founder chaos mode" below |

## Founder chaos mode

After your first signup, find your user id in the `profiles` collection (`userId` field), put it in `FOUNDER_USER_ID`, restart the server. Every full page reload of your own public page re-rolls: theme, pfp shape, collage image order, animated background effect (stint), and page-load animation. Everyone else's page stays exactly as they set it.

## Architecture notes

- `lib/auth.ts` wraps trustlyx's `AuthSDK`. Login is handled via cookies (`access_token`, `refresh_token`), set httpOnly.
- `login()` in trustlyx only returns tokens, not a user object — the user id is decoded from the JWT itself (`jsonwebtoken`), not returned by the SDK call. OAuth's `handleOAuthLogin()` does return a full user object, so that path is more direct.
- Every user gets a `Profile` document (separate from trustlyx's own user/auth collection) created on first login — either password login or OAuth callback.
- Middleware (`middleware.ts`) does a cheap cookie-presence check to gate `/dashboard`; real verification happens per-request via `getCurrentUser()`.
- Click and page-view analytics are private — visible only on your own dashboard (`/api/analytics/me`), never rendered on the public page.
- Live wallpapers are capped at 200KB to keep page load fast on mobile data.
- Unsplash integration follows their API terms: hotlinked URLs (not re-hosted), photographer attribution shown, and a download-tracking ping fired when a photo is actually applied as a background (required even though the free license itself doesn't legally require attribution).

## Known gaps

- No drag-to-reorder for links/collage images — up/down arrow buttons instead.
- No rate limiting on `/api/upload` yet.
- Not tested against a live MongoDB/Cloudinary/Unsplash setup — only verified via `npm run build` (full type-check + route compilation, all clean).
