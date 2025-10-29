# Deployment Guide - Vercel

This guide will help you deploy r/Retro to Vercel with Convex.

## Prerequisites

- GitHub account
- Vercel account (free tier works great!)
- Convex account (free tier)

## Step 1: Set Up Convex Production Deployment

1. **Create a production deployment in Convex:**

```bash
npx convex deploy
```

This will:

- Create a new production deployment
- Generate a production deployment URL
- Give you a deployment key

2. **Save your deployment information:**

- Production URL: `https://your-project.convex.cloud`
- Deployment Key: Will be shown in the terminal (starts with `prod:...`)

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project

3. **Configure Environment Variables:**

In Vercel project settings, add:

| Name                | Value                                                                  |
| ------------------- | ---------------------------------------------------------------------- |
| `VITE_CONVEX_URL`   | Your production Convex URL (e.g., `https://your-project.convex.cloud`) |
| `CONVEX_DEPLOY_KEY` | Your Convex deployment key (from step 1)                               |

4. **Deploy:**
   - Click "Deploy"
   - Vercel will build and deploy your app
   - You'll get a URL like: `https://your-app.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI:**

```bash
npm i -g vercel
```

2. **Login to Vercel:**

```bash
vercel login
```

3. **Set environment variables:**

```bash
vercel env add VITE_CONVEX_URL
# Paste your production Convex URL

vercel env add CONVEX_DEPLOY_KEY
# Paste your Convex deployment key
```

4. **Deploy:**

```bash
vercel --prod
```

## Step 3: Verify Deployment

1. Visit your Vercel URL
2. Enter your name in the modal
3. Create a test meme
4. Verify it appears in real-time

## Troubleshooting

### Build fails with "Cannot find module '../convex/\_generated/api'"

**Solution:** Make sure `CONVEX_DEPLOY_KEY` is set in Vercel environment variables. This is needed to generate Convex types during build.

### "VITE_CONVEX_URL is undefined"

**Solution:**

1. Check that `VITE_CONVEX_URL` is set in Vercel
2. Make sure it starts with `https://`
3. Redeploy after adding the variable

### Images not saving

**Solution:** This is likely a Convex deployment URL mismatch. Make sure:

- You're using the production URL (not the dev URL)
- The URL is correctly set in Vercel environment variables

## Environment Variables Reference

### Required Variables

- **`VITE_CONVEX_URL`** (Production)
  - Your Convex production deployment URL
  - Format: `https://your-project.convex.cloud`
  - Get it from: `npx convex deploy`

- **`CONVEX_DEPLOY_KEY`** (Build-time)
  - Allows Vercel to generate Convex types during build
  - Format: `prod:...` (secret, never commit!)
  - Get it from: Convex dashboard or `npx convex deploy`

### Development vs Production

| Environment | VITE_CONVEX_URL                                             |
| ----------- | ----------------------------------------------------------- |
| Local Dev   | `https://your-dev.convex.cloud` (from `npx convex dev`)     |
| Production  | `https://your-prod.convex.cloud` (from `npx convex deploy`) |

## Continuous Deployment

Once set up, every push to `main` will automatically:

1. Trigger a Vercel build
2. Generate Convex types
3. Build the Vite app
4. Deploy to your Vercel URL

## Custom Domain (Optional)

1. Go to Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Vercel will automatically handle HTTPS

## Security Notes

- ✅ `CONVEX_DEPLOY_KEY` is build-time only (not exposed to client)
- ✅ `VITE_CONVEX_URL` is safe to expose (it's public)
- ✅ Convex handles authentication and security
- ❌ Never commit deployment keys to git

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Convex Docs: https://docs.convex.dev/production/hosting/vercel
- Issues: Open an issue in this repository
