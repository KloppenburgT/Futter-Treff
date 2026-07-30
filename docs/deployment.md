# Deployment & Environment Setup

## Supabase Edge Functions
1. Authenticate with Supabase: `supabase login`.
2. Deploy functions: `supabase functions deploy orders payments notifications --project-ref $SUPABASE_PROJECT`.
3. Verify: `supabase functions list`.

## Webhooks (Stripe/PayPal)
- Configure endpoint URLs to `/payments/webhook` on your deployed domain.
- Rotate signing secrets via environment variables `STRIPE_WEBHOOK_SECRET` and `PAYPAL_WEBHOOK_SECRET`.

## Progressive Web App
- Build the PWA bundle: `npm run build` (hook up your bundler).
- Serve static assets from `dist/` with caching headers.

## Sandbox / Live Switching
- Define `.env.sandbox` and `.env.production` with `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `STRIPE_KEY`, `PAYPAL_KEY`.
- Switch environments by exporting `NODE_ENV=sandbox` or `NODE_ENV=production` before running deployments.
