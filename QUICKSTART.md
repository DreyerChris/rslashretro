# Quick Start Guide - Production Deployment

## Step 1: Deploy Convex Backend

This creates your database and functions in production.

```bash
npx convex deploy
```

**What this does:**

- Creates the `posts`, `comments`, and `votes` tables
- Deploys all functions from `convex/` folder
- Creates indexes for efficient queries
- Gives you a production URL

**Expected output:**

```
✓ Deployed schema
✓ Created table: posts
✓ Created table: comments
✓ Created table: votes
✓ Deployed functions
  - posts:list
  - posts:create
  - posts:vote
  - comments:create

Production deployment URL: https://your-project.convex.cloud
```

**Copy your production URL!** You'll need it for Vercel.

## Step 2: Verify Tables Were Created

Go to https://dashboard.convex.dev and check:

1. Select your production deployment
2. Go to "Data" tab
3. You should see 3 tables:
   - `posts`
   - `comments`
   - `votes`

If tables are missing, run `npx convex deploy` again.

## Step 3: Deploy to Vercel

### Option A: Via Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. **Add environment variable:**
   - Name: `VITE_CONVEX_URL`
   - Value: Your production URL from Step 1
4. Click "Deploy"

### Option B: Via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Add environment variable
vercel env add VITE_CONVEX_URL production
# Paste your production URL when prompted

# Deploy
vercel --prod
```

## Step 4: Test Your Deployment

1. Visit your Vercel URL
2. Enter your name
3. Create a test meme
4. Verify it appears in the feed

## Troubleshooting

### "Tables don't exist" error

**Cause:** Schema wasn't deployed to production.

**Fix:**

```bash
npx convex deploy --push-schema
```

This forces the schema to be pushed even if it thinks it's already deployed.

### "Wrong deployment" error

**Cause:** Using dev URL instead of production URL.

**Fix:**

- Dev URL: `https://random-words-123.convex.cloud`
- Prod URL: `https://your-project-name.convex.cloud`

Make sure Vercel has the **production** URL!

### No data showing

**Cause:** Frontend is connecting to dev deployment, not production.

**Fix:**

1. Check Vercel environment variables
2. Make sure `VITE_CONVEX_URL` matches production
3. Redeploy Vercel

## Checking Which Deployment You're Connected To

In your browser console:

```javascript
console.log(import.meta.env.VITE_CONVEX_URL);
```

Should show your production URL, not dev URL.

## Quick Reference

```bash
# Local development
npx convex dev          # Start dev server
npm run dev:frontend    # Start frontend

# Production deployment
npx convex deploy       # Deploy backend
vercel --prod          # Deploy frontend

# Check status
npx convex dashboard   # Open Convex dashboard
```

## Need Help?

See [CONVEX_SETUP.md](./CONVEX_SETUP.md) for detailed troubleshooting.
