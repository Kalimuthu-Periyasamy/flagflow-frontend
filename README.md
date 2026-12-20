# FlagFlow Dashboard

Manage feature releases with Angular 22, TypeScript, Angular Material and RxJS.
The dashboard connects to the [FlagFlow Spring Boot API](https://github.com/Kalimuthu-Periyasamy/flagflow-backend).

## Run locally

Start the backend on port 8081 first. With Node.js 26 and npm installed, run:

```sh
npm ci
npm start
```

Open [FlagFlow](http://localhost:4200). The development proxy forwards /api
to 127.0.0.1:8081. Both services are intended for local use without sign-in.

## Try a release

1. Create Checkout with the permanent key CHECKOUT and leave it disabled.
2. Click Evaluate twice and open Cache to compare misses and hits.
3. Toggle the flag and evaluate again to see the updated result.
4. Open Activity to inspect the before and after values.

Search by name or key, filter by status, and page through results. If another
editor changes the same flag, refresh and reopen the editor before retrying.

## Build

Run `npm run build` to produce dist/flagflow. API calls live in src/app/core/api.ts,
types in src/app/models, and dashboard components in src/app/features/dashboard.
