# Crypto Tracker

A cryptocurrency market dashboard built as Project 2 of Week 2 of my web development internship. It shows live prices from the CoinGecko public API.

**Live Demo:** [your-vercel-link]
**Repository:** https://github.com/devtabish/crypto-tracker

## Features

- Live price cards for the top 50 coins by market cap (Bitcoin, Ethereum and major altcoins)
- 24 hour trend formatting: green with an up arrow for gains, red with a down arrow for losses
- Search by name or symbol that filters the data already in memory, with no extra API requests
- Refresh button with a 30 second cooldown and a "last updated" time
- Loading spinner and error banners with a Retry button
- Responsive layout, tested from 320px mobile to desktop

## Tech Stack

React, TypeScript, Vite, Tailwind CSS, CoinGecko public API, deployed on Vercel.

## Folder Structure

```
src/
├─ components/
│   ├─ Header/MainNavbar.tsx
│   └─ Footer/Footer.tsx
├─ pages/Home/
│   ├─ Home.tsx                  State: coins, loading, error, search
│   ├─ components/
│   │   ├─ CoinCard.tsx          One coin card
│   │   ├─ TrendBadge.tsx        Green/red 24h change
│   │   ├─ SearchBar.tsx
│   │   ├─ RefreshBar.tsx        Refresh button, cooldown, last updated
│   │   ├─ ErrorBanner.tsx
│   │   └─ LoadingSpinner.tsx
│   └─ utils/
│       ├─ coinApi.ts            fetchCoins with caching and error handling
│       ├─ coinTypes.ts
│       └─ format.ts             Price, market cap and trend formatting
└─ routes/, BaseLayout.tsx
```

## How It Works

- **API integration:** `fetchCoins` calls the CoinGecko `/coins/markets` endpoint with `async/await` and maps the response into a small `Coin` type. Items with missing data are skipped instead of breaking the page.
- **Rate limits:** The free keyless API allows only a few requests per minute. Results are cached for 30 seconds, simultaneous calls share one request, and the Refresh button has a cooldown.
- **Search filter:** The search box filters the list that is already in state, so typing never triggers an API request.
- **Trend formatting:** The 24h change decides the color, arrow and sign. Values that round to 0.00 and missing values are shown in grey.
- **Defensive coding:** Network failures, timeouts, 429 and server errors, and invalid data each show a clear message. If a refresh fails, the previous prices stay on screen.

## Run Locally

```bash
git clone https://github.com/devtabish/crypto-tracker.git
cd crypto-tracker
npm install
npm run dev
```

No API key is needed. Build for production: `npm run build`

## Git Workflow

Work was done on the `dev` branch and merged into `main` after testing.

## Deployment

Deployed on Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`).

## Challenges and Learnings

- [e.g. Working with an API rate limit using caching and a refresh cooldown]
- [e.g. Fixed TypeScript lib target errors for newer JavaScript features]
- [e.g. Fixed a mobile overflow issue with min-w-0 and grid-cols-1]

## Screenshots

[Add desktop, mobile, search and error banner views]
