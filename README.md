# Ashritha Chit Funds

**[Open the Vercel preview](https://ashrithachitfund-kaf62912x-kushals-projects-aacabcc6.vercel.app)** · Vercel sign-in may be required.

This review build uses fictional branch data and educational examples. Official contacts and legal disclosures are pending approval.

Premium, responsive, frontend-only corporate information website. Part of Ashritha Group.

## Requirements
- Node.js 20.9+ and npm

## Setup
```bash
npm ci
npm run dev
```
Open http://localhost:3000.

## Quality checks
```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## Static deployment
`next.config.ts` enables Next.js static export. `npm run build` generates the deployable `out/` directory.
Deploy the repository to Vercel with framework preset Next.js and build command `npm run build`. No environment variables or backend services are required.

## Routes
- `/` Home
- `/about` About
- `/how-it-works` Educational walkthrough
- `/examples` Examples and comparison
- `/examples/example-a`, `/examples/example-b`, `/examples/example-c`
- `/questions` FAQ and glossary
- `/branches` Sample branch directory
- `/support` Customer support information
- `/visit-checklist` Visit checklist
- `/disclosures` Disclosures
- `/privacy` Privacy
- `/404` Not found

## Important content and compliance notes
- Branch records are fictional samples, not real offices. No fabricated address, phone number or map pin is shown.
- Financial examples are fictional educational illustrations only; they are not available schemes, quotations or promised payouts.
- The calculator distinguishes gross amount, illustrative discount and net illustration. It does not calculate actual payment obligations.
- Company history, registration, approvals, awards, management and contact details are not invented.
- Disclosure and privacy policy wording is marked as draft pending review.
- No backend, member login, enrolment, KYC, payments, bidding, live draws, uploads, lead forms, CRM, database, chatbot, tracking or analytics.

Use npm start after building for a static preview at http://127.0.0.1:3010. Comparison URLs accept ?a=example-c&b=example-a. Keep indexing disabled until approval.
