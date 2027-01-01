# Srishti & Abhishek — Royal Wedding Website

Standalone Next.js 15 + React 19 + TypeScript wedding website.

## Run locally
```bash
cd wedding
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy on Vercel
Import this repository and set **Root Directory** to `wedding`. Framework: Next.js. Build command: `npm run build`.

## Before launch
- Replace the hero image URL in `app/globals.css` with the approved locally hosted palace image at `/images/palace.webp`.
- Replace couple portrait placeholders with approved photographs.
- Confirm ceremony details and timings with the families.
- Configure the RSVP destination WhatsApp number. Current form opens a WhatsApp share handoff and does not store submissions.
- Verify the venue pin and directions.

The RSVP form does not store guest details in a database.