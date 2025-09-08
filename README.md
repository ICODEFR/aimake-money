# aimake-money
 A comprehensive affiliate marketing management platform that helps users track, optimize, and scale their affiliate marketing business with powerful analytics and automation tools.  🚀

/ (project root)
├─ package.json
├─ tsconfig.json
├─ next.config.js
├─ prisma/
│   └─ schema.prisma
├─ .env.example
├─ README.md
├─ lib/
│   ├─ prisma.ts
│   ├─ stripe.ts
│   └─ paypalClient.ts
├─ pages/
│   ├─ _app.tsx
│   ├─ index.tsx
│   ├─ api/
│   │   ├─ checkout_session.ts
│   │   ├─ webhooks/
│   │   │   ├─ stripe.ts
│   │   │   └─ paypal.ts
│   │   └─ admin/
│   │       ├─ login.ts
│   │       ├─ logout.ts
│   │       ├─ payouts.ts
│   │       ├─ payouts/
│   │       │   ├─ retry/[id].ts
│   │       │   └─ batch/[id].ts
│   └─ admin/
│       ├─ login.tsx
│       └─ payouts.tsx
├─ middleware.ts
├─ scripts/
│   ├─ revenue-splitter.ts
│   └─ payout-worker.ts
└─ styles/
    └─ globals.css
