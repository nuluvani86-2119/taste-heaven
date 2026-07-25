# Taste Haven — Backend

A small Node.js + Express API that powers the reservation and newsletter
forms on the Taste Haven website, backed by SQLite, and sends email
notifications via SMTP (Nodemailer).

## What it does

- `POST /api/reservations` — validates and saves a reservation, then:
  - emails **your** restaurant inbox (`RESTAURANT_NOTIFY_EMAIL`) the booking details
  - emails the **guest** a confirmation
- `GET /api/reservations` — lists all saved reservations (for your own admin use — add auth before exposing this publicly)
- `POST /api/newsletter` — saves a subscriber email and sends a welcome email
- Serves the website itself as static files from `/public`

Data is stored in a local SQLite file, `taste-haven.db` (created automatically on first run).

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure email**
   Copy `.env.example` to `.env` and fill in your SMTP details:
   ```bash
   cp .env.example .env
   ```
   - For Gmail: use an [App Password](https://myaccount.google.com/apppasswords) (not your regular password), `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`.
   - Any SMTP provider works: SendGrid, Mailgun, Postmark, Amazon SES, Resend, etc. — just swap the host/port/credentials.
   - `RESTAURANT_NOTIFY_EMAIL` is where new-booking alerts get sent (your restaurant's inbox).

3. **Run it**
   ```bash
   npm start
   ```
   Visit **http://localhost:3000** — the full site is served from here, with the reservation and newsletter forms now hitting the real API.

   For auto-restart on file changes during development:
   ```bash
   npm run dev
   ```

## Notes

- If SMTP isn't configured yet, reservations and subscriptions still save to the database — only the email step will fail (logged to the console), so the booking is never lost.
- `express-rate-limit` caps form submissions per IP to reduce spam/abuse.
- The `GET /api/reservations` route has **no authentication** — it's meant for local/admin use only. Add an auth check before deploying publicly if you plan to use it as a real admin view.
- To view saved data directly, open `taste-haven.db` with any SQLite browser (e.g. [DB Browser for SQLite](https://sqlitebrowser.org/)).

## Deploying

This is a standard Express app — it runs on Render, Railway, Fly.io, a VPS,
or any Node host. Just set the environment variables from `.env.example`
in your host's dashboard instead of a local `.env` file.
