# Family Budget AI website

Next.js product site and founder article for `www.mydevstudio.co.uk`.

## Environment

Copy `.env.example` into your deployment environment and set:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_COMMERCE_API_BASE_URL`
- optional Umami analytics values:
  - `NEXT_PUBLIC_UMAMI_SCRIPT_URL`
  - `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
  - `NEXT_PUBLIC_UMAMI_HOST_URL`
  - `NEXT_PUBLIC_UMAMI_DOMAINS`

The website is designed to run behind `nginx` as a standalone Family Budget AI app site.

## Article sharing analytics

When Umami is configured, share article links with UTM tags so social traffic is easier to recognise even when the app does not send a referrer:

```text
https://www.mydevstudio.co.uk/articles/family-budget-ai?utm_source=tiktok&utm_medium=social&utm_campaign=family_budget_ai
```

## Local development

```bash
npm install
npm run dev
```

Validation:

```bash
npm run validate
npm run build
```

## VPS deployment shape

Recommended layout on the VPS:

- app code: `/srv/www/family-budget-ai-website/current`
- env file: `/etc/mydevstudio/family-budget-ai-website.env`
- systemd unit: `/etc/systemd/system/family-budget-ai-website.service`
- nginx vhost: `/etc/nginx/sites-available/mydevstudio.co.uk.conf`

Templates live in:

- `deploy/env/family-budget-ai-website.env.example`
- `deploy/systemd/family-budget-ai-website.service`
- `deploy/nginx/mydevstudio.co.uk.conf`

## Cutover note

