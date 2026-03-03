# MicroGig - Micro-Task Platform for Africa

<p align="center">
  <img src="https://via.placeholder.com/400x100/10B981/FFFFFF?text=MicroGig" alt="MicroGig Logo" />
</p>

<p align="center">
  The #1 micro-task platform for Africa. Earn money by completing surveys, installing apps, watching videos, and doing micro-tasks.
</p>

<p align="center">
  <a href="https://vercel.com">
    <img src="https://vercel.com/button" alt="Deploy to Vercel" />
  </a>
</p>

## Features

### 🎯 Core Features
- **Multi-Source Task Aggregation** - Tasks from 12+ providers (Lootably, CPX, AdGate, BitLabs, Pollfish, etc.)
- **Africa-Focused** - Tasks specifically available for Nigeria, Kenya, Ghana, Rwanda, Uganda, South Africa
- **Mobile Money Payouts** - MTN, Airtel, M-Pesa, Vodafone Cash
- **Bank Transfers** - Nigeria, Kenya, Ghana, South Africa
- **Crypto Withdrawals** - USDT, Bitcoin, Ethereum
- **Referral System** - 5% lifetime earnings from referrals

### 🛡️ Security
- JWT Authentication with refresh tokens
- Rate limiting per endpoint
- Fraud detection scoring
- Anti-cheat verification
- CSRF protection
- Content Security Policy

### 📊 Analytics & Tracking
- User behavior tracking
- Scroll depth monitoring
- Task funnel analytics
- Heatmap data collection
- Engagement scoring

### 🔍 Advanced SEO
- JSON-LD Structured Data
- Sitemap.xml auto-generation
- Robots.txt
- Programmatic SEO pages
- Hreflang for multilingual
- Core Web Vitals optimized

### 🚀 Performance
- Next.js 14 with App Router
- Redis caching
- Image optimization (AVIF/WebP)
- Static generation for SEO pages
- Edge caching

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB with Prisma ORM
- **Authentication**: JWT with refresh tokens
- **Payments**: Flutterwave, Paystack, Mobile Money APIs
- **Task Providers**: Lootably, CPX, AdGate, BitLabs, Pollfish

## Quick Start

```bash
# Install dependencies
npm install --legacy-peer-deps

# Set up environment variables
cp .env.example .env

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Seed database (optional)
npm run db:seed

# Start development server
npm run dev
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── dashboard/         # User dashboard
│   ├── tasks/             # Task listing pages
│   ├── leaderboard/       # Leaderboard page
│   └── faq/               # FAQ page
├── components/            # React components
│   ├── gamification/      # Daily rewards, spin wheel
│   ├── layout/            # Header, Footer
│   └── tasks/             # Task cards, filters
├── lib/                   # Core libraries
│   ├── api/               # API utilities
│   ├── payments/          # Payment gateways
│   └── providers/         # Task provider integrations
└── hooks/                 # Custom React hooks
```

## Environment Variables

See `.env.example` for required variables.

## Deployment

See [DEPLOY.md](./DEPLOY.md) for detailed deployment instructions.

## License

MIT License - feel free to use this project for learning or commercial purposes.
