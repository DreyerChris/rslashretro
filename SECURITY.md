# Security Guidelines

## Secret Detection

This project uses automated secret detection to prevent accidental commits of API keys, tokens, and other sensitive information.

### Pre-commit Checks

Before each commit, the following is automatically checked:
- API keys and secrets
- AWS credentials
- GitHub tokens
- Private keys
- Bearer tokens
- Database passwords
- Service tokens (Slack, Stripe, etc.)

### What Gets Detected

The pre-commit hook scans for:
- `API_KEY`, `APIKEY`, `API_SECRET`
- AWS access keys (AKIA...)
- GitHub personal access tokens (ghp_...)
- Private RSA/EC keys
- Bearer tokens
- Basic auth credentials
- Slack tokens (xox...)
- Stripe keys (sk_..., pk_...)

### Handling Secrets Safely

✅ **DO:**
- Store secrets in `.env` or `.env.local` (already gitignored)
- Use environment variables
- Keep the `.env.example` file updated with dummy values
- Rotate any accidentally committed secrets immediately

❌ **DON'T:**
- Hardcode API keys in source files
- Commit `.env` or `.env.local` files
- Use `--no-verify` to bypass checks (unless absolutely necessary)

### False Positives

If the checker flags something that's not a secret:
1. Review it carefully to confirm it's safe
2. If it's a test value or comment, consider rephrasing
3. Add the file to `IGNORE_PATTERNS` in `scripts/check-secrets.js`

### Bypassing Checks (Emergency Only)

If you absolutely must bypass the check:
```bash
git commit --no-verify -m "your message"
```

**Warning:** Only use `--no-verify` if you're 100% certain there are no secrets!

### Already Committed a Secret?

If you accidentally committed a secret:

1. **Immediately rotate/revoke** the secret in your service (Convex, AWS, etc.)
2. Remove it from your repository history:
```bash
# Use BFG Repo-Cleaner or git filter-branch
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch PATH/TO/FILE" \
  --prune-empty --tag-name-filter cat -- --all
```
3. Force push (coordinate with team):
```bash
git push origin --force --all
```
4. Have all team members re-clone the repository

## Environment Variables

Required environment variables (add to `.env.local`):
- `VITE_CONVEX_URL` - Your Convex deployment URL

See `.env.example` for the template.

## Reporting Security Issues

If you discover a security vulnerability, please email [your-email] instead of using the issue tracker.

