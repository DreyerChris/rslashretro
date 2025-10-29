# Convex Setup & Troubleshooting

## Initial Setup

### Local Development

1. **Start Convex dev server:**
```bash
npx convex dev
```

This will:
- Start the Convex development server
- Watch for changes to `convex/` directory
- Auto-generate `.env.local` with your dev URL
- Deploy functions automatically on changes

2. **In a new terminal, start your app:**
```bash
npm run dev:frontend
```

### Production Deployment

1. **Deploy Convex functions to production:**
```bash
npx convex deploy
```

2. **Copy the production URL** (e.g., `https://your-project.convex.cloud`)

3. **Set in Vercel environment variables:**
   - Go to Vercel project settings
   - Add `VITE_CONVEX_URL` with your production URL
   - Redeploy

## Common Issues

### "Server Error" when loading posts

**Problem:** Convex function exists but is failing to execute.

**Solution:** Make sure your Convex functions are deployed:

**For local development:**
```bash
# Make sure convex dev is running
npx convex dev
```

**For production:**
```bash
# Redeploy Convex functions
npx convex deploy

# Then redeploy Vercel
```

### Changes to `convex/` folder not reflecting

**Problem:** Modified Convex functions but still seeing old behavior.

**Solution:**

**Local:**
- Restart `npx convex dev`
- Check terminal for compilation errors

**Production:**
- Run `npx convex deploy` again
- Verify deployment in Convex dashboard

### "Function not found" errors

**Problem:** Function reference mismatch.

**Solution:** Check that function names match:
- File: `convex/posts.ts`
- Export: `export const list = query({ ... })`
- Reference: `api.posts.list` in `src/convex-types.ts`

## Convex Dashboard

Access your Convex dashboard at: https://dashboard.convex.dev

Here you can:
- ✅ View deployed functions
- ✅ Monitor function calls and errors
- ✅ View database tables and data
- ✅ Check logs for debugging
- ✅ Manage deployments

## Database Indexes

This app uses these indexes (defined in `convex/schema.ts`):

```typescript
posts: defineTable({...}).index("by_timestamp", ["timestamp"])
comments: defineTable({...}).index("by_post", ["postId"])
votes: defineTable({...}).index("by_post_and_user", ["postId", "userId"])
```

Indexes are created automatically when you deploy.

## Updating Convex Functions

1. **Edit files in `convex/` directory**
2. **For local dev:** Changes auto-deploy if `npx convex dev` is running
3. **For production:**
   ```bash
   npx convex deploy
   ```
4. **No changes needed in frontend** - types are manual

## Environment URLs

- **Dev:** `https://[random].convex.cloud` (from `npx convex dev`)
- **Prod:** `https://[project-name].convex.cloud` (from `npx convex deploy`)

Use dev URL in local `.env.local` and prod URL in Vercel.

## Testing Locally

```bash
# Terminal 1: Start Convex dev server
npx convex dev

# Terminal 2: Start frontend
npm run dev:frontend

# Visit http://localhost:5173
```

## Debugging Tips

1. **Check Convex dashboard logs** for function errors
2. **Use browser console** to see client-side errors
3. **Verify environment variables** are set correctly
4. **Check Network tab** for failed Convex requests
5. **Ensure Convex dev/prod is running** when testing

## Need Help?

- Convex Docs: https://docs.convex.dev
- Convex Discord: https://convex.dev/community
- Check function logs in dashboard

