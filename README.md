# Quốc Khánh Việt Nam 2/9 Landing Page

A production-ready Vite + React 19 landing page celebrating Vietnam National Day with responsive layout, GSAP/AOS motion, Swiper gallery, Tailwind styling, Bootstrap grid utilities, SEO metadata, PWA files, and accessible interactions.

## Tech Stack

- React 19 + Vite
- Tailwind CSS for visual styling
- Bootstrap 5 grid and responsive utilities
- GSAP, AOS, SwiperJS
- jQuery for small scroll helpers
- Lucide React and Bootstrap Icons

## Run Locally

```bash
npm install
npm run dev
```

## Connect The Wish Form To Google Sheets

The contact wish form sends submissions to a Google Apps Script Web App. The target spreadsheet is:

```txt
https://docs.google.com/spreadsheets/d/18OSkCpf0uJRaRMLJRiYEPwvP2RLzD1InOhmixlhjBQw/edit
```

1. Open [Google Apps Script](https://script.google.com/).
2. Create a new project.
3. Paste the code from `scripts/google-apps-script.js`.
4. Check the sheet tab name. The script uses `Sheet1`; change `SHEET_NAME` if your first tab has another name.
5. Click **Deploy** > **New deployment** > **Web app**.
6. Set **Execute as** to **Me**.
7. Set **Who has access** to **Anyone**.
8. Copy the Web App URL.
9. Create a `.env` file from `.env.example` and paste the URL:

```bash
VITE_GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

10. Restart the dev server.

Recommended header row in Google Sheets:

```txt
Created At | Name | Email | Message | Page | User Agent
```

## Production

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`.
