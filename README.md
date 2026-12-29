# HomeCare Match Romania

Practical, simple marketplace that connects families needing elderly home care with available caregivers.

## Why this exists

Romania has ~4 million people over 65. Only ~35,000 residential care beds exist (need is 200k+). Formal home care covers a tiny fraction of need. Massive shortage of nurses and carers (thousands of vacancies). Families are stuck. This is a clear demand > supply gap.

## Profit model

- Commission: 10-15% on successful matches / monthly care packages
- Subscription for agencies or verified caregivers: 99-299 RON/month for premium listing + leads
- Featured placements for professional services

Target: start with 50-100 matches/month → 15-40k RON revenue, scale from there.

## Tech (KISS, enterprise-grade enough)

- Next.js (App Router) + Tailwind – deploys in 2 minutes on Vercel
- Supabase or simple Postgres for users/listings (add later)
- Stripe for payments
- Clean folder structure, no over-engineering

## Quick start

```bash
npm install
npm run dev
```

Deploy: connect repo to Vercel. Done.

## Action plan – how to start and make money (practical)

1. **Week 1 – Validate**
   - Talk to 10 families in Bucharest/Cluj who have elderly parents.
   - Talk to 5 carers or agencies.
   - Post simple Google Form / landing and measure interest.

2. **Week 2-3 – MVP**
   - This repo is the base. Add real auth + listings (Supabase is easiest).
   - Simple search by city + needs (hours, medical, language).
   - Manual matching at first if needed.

3. **Month 1 – First revenue**
   - Recruit 20-30 caregivers (local Facebook groups, OLX, hospitals).
   - Get 10 paying families.
   - Take commission or charge listing fee.

4. **Scale**
   - Add verification (ID, certificates).
   - Expand to other cities.
   - Partner with existing small care agencies.
   - Add scheduling + payments in-app.

## Architecture notes

Keep it simple. One main flow: Family posts need → Caregivers apply or get matched → Book → Pay.

No microservices. No complex state. Server components where possible.

## License

MIT – reuse freely.
