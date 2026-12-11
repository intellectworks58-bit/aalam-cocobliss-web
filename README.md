# aalam-cocobliss-web

A curated Next.js showcase platform for **AALAM Resorts & Villas** (33-acre wellness retreat in Anaikatti) and **Coco Bliss EcoSerenity Villas & Plots** (`K-RERA/PRJ/PKD/132/2025`), grounded directly in official brochures and on-site aerial photography.

## Features

- **Three Dedicated Routes**:
  - `/` — Unified sanctuary comparison portal with animated full-bleed photography & plot overview.
  - `/aalam` — Deep editorial experience covering Aalam's Banyan philosophy, Managed Rental Program (`YOU OWN · WE MANAGE · WE SHARE`), 21+ resort/adventure amenities, Wellness & Eco-Security, and 147 surveyed plots.
  - `/coco-bliss` — Full Coco Bliss experience with RERA badge, sustainable commitments, Club House / Pool / Villa showcases, 12 categorized amenities, smart OTP access, and 151 surveyed plots (`Block A` & `Block B`).
- **Interactive Brochure Studio & PDF Download**: 10-spread digital viewer with `1.8x` zoom and 1-click official PDF downloads (`/brochures/aalam-brochure.pdf` & `/brochures/coco-bliss-brochure.pdf`).
- **Plot & Layout Explorer**: Searchable, filterable inventory table paired with zoomable master survey layout maps and one-click plot enquiry prefill.
- **Enquiry API (`/api/enquiry`)**: Validates Name, Phone Number, Project, and City; persists locally in `.data/` (or Vercel `/tmp`), logs submissions, and optionally forwards JSON payloads via `ENQUIRY_WEBHOOK_URL` and pre-filled WhatsApp links via `NEXT_PUBLIC_WHATSAPP_NUMBER`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fintellectworks58-bit%2Faalam-cocobliss-web)

Or deploy directly via Vercel CLI:

```bash
npx vercel --prod
```

### Optional Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Country code + mobile digits (e.g. `91XXXXXXXXXX`) to enable instant WhatsApp prefill after enquiry confirmation. |
| `ENQUIRY_WEBHOOK_URL` | Optional server webhook URL (Google Apps Script, n8n, Zapier, Slack, CRM) to receive `POST` JSON lead payloads in production. |
