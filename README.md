# FlagFlow Dashboard

[![CI](https://github.com/Kalimuthu-Periyasamy/flagflow-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Kalimuthu-Periyasamy/flagflow-frontend/actions/workflows/ci.yml) ![Angular](https://img.shields.io/badge/Angular-22-bc1455) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6) ![RxJS](https://img.shields.io/badge/RxJS-7-8545bb)

Manage feature releases, inspect change history and see how often a flag evaluation reaches the cache. The Angular Material dashboard connects to the [FlagFlow Spring Boot API](https://github.com/Kalimuthu-Periyasamy/flagflow-backend).

![FlagFlow dashboard showing four illustrative payment flags](docs/dashboard.png)

*Angular dashboard with sample data. A fresh database starts empty.*

## Architecture

```mermaid
flowchart LR
    UI[Dashboard and forms] -->|Angular signals| Client[HttpClient and RxJS]
    Client --> Proxy[Development proxy]
    Proxy --> API[Spring Boot API]
    API -->|Manage flags and history| DB[(PostgreSQL)]
    API -->|Evaluate key| C[Caffeine]
    C -->|Miss| DB
```

## Quick start

Start the backend on port 8081. With Node.js 26 and npm installed, run:

```sh
npm ci
npm start
```

Open [FlagFlow](http://localhost:4200). The development proxy forwards /api to 127.0.0.1:8081. Keep both services local because the demo has no authentication.

1. Create **Checkout** with key `CHECKOUT` and leave it disabled.
2. Click **Evaluate** twice and open **Cache** to compare misses and hits.
3. Enable Checkout and evaluate it again. Open **Activity** to compare the saved states.
4. Filter by status or search by key. Each page shows up to eight flags.

## API example

With the development server running, query the same endpoint as the Evaluate button:

```sh
curl http://localhost:4200/api/v1/features/evaluate/CHECKOUT
```

```json
{"featureKey":"CHECKOUT","enabled":true}
```

Editing sends the last observed version. If the server returns 409, refresh and reopen the editor before applying the change again.

## Development

[API client](src/app/core/api.ts) · [Data models](src/app/models/flag.ts) · [Dashboard](src/app/features/dashboard/dashboard.ts)

GitHub Actions runs `npm ci` and `npm run build` on pushes and pull requests. The production bundle goes to dist/flagflow. A deployment needs its own /api proxy.
