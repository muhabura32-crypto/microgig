# AfriGig Deployment Guide

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### Option 2: GitHub Integration

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: AfriGig platform"
git branch -M main
git remote add origin https://github.com/yourusername/afrigig.git
git push -u origin main
```

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure environment variables:
   - `DATABASE_URL` - MongoDB connection string (use MongoDB Atlas free tier)
   - `JWT_SECRET` - Random string for JWT tokens
   - `NEXT_PUBLIC_APP_URL` - Your Vercel URL
   - `REDIS_URL` - Optional (for caching)

6. Click "Deploy"

## Required Environment Variables

Create a `.env` file with these variables:

```env
# Database (MongoDB Atlas)
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/afrigig

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars

# App URL
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
NEXT_PUBLIC_API_URL=https://your-app.vercel.app/api

# Payment Gateways (Optional - add later)
FLUTTERWAVE_PUBLIC_KEY=your_flutterwave_key
FLUTTERWAVE_SECRET_KEY=your_flutterwave_secret
PAYSTACK_PUBLIC_KEY=your_paystack_key

# Offerwall APIs (Optional - add later)
LOOTABLY_API_KEY=your_lootably_key
CPX_API_KEY=your_cpx_key
ADGATE_API_KEY=your_adgate_key
```

## Database Setup

1. Create free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Add to Vercel environment variables

## After Deployment

1. Visit your Vercel URL
2. Test the homepage loads
3. Test `/tasks` page
4. Test `/api/tasks` API endpoint
5. Check Vercel logs for errors

## Troubleshooting

### Build Errors
- Run `npm run build` locally first to check for errors
- Check TypeScript errors with `npx tsc --noEmit`

### Runtime Errors
- Check Vercel function logs in Dashboard
- Verify environment variables are set
- Check MongoDB connection

### Performance Issues
- Enable Redis for caching
- Check Vercel function region matches your target audience
- Monitor Core Web Vitals in Vercel Analytics
