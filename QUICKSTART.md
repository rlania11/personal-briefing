# Quick Start Guide

Get your daily briefing running in 10 minutes!

## Prerequisites (1 min)

You'll need:
- Free GitHub account
- Gmail account
- Free Claude API key (from console.anthropic.com)
- Twitter API key (optional, for X account monitoring)

## Setup Steps (9 min)

### 1. Gmail App Password (2 min)

1. Visit https://myaccount.google.com/apppasswords
2. Select "Mail" → "Windows Computer"
3. Copy the 16-character password
4. **Store this safely - it's your `GMAIL_PASSWORD`**

### 2. Get API Keys (2 min)

**Claude API:**
- Visit https://console.anthropic.com/
- Create account → API keys
- Generate key (free tier with $5/month limit)

**Twitter API (Optional):**
- Visit https://developer.twitter.com/
- Create app → Keys and tokens
- Get Bearer Token

### 3. Create GitHub Repository (2 min)

1. Create new repo on github.com: `personal-briefing`
2. Make it **PUBLIC**
3. Push code:

```bash
cd ~/Documents/Claude/Personal\ Briefing
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/personal-briefing.git
git push -u origin main
```

### 4. Add GitHub Secrets (2 min)

Go to: **Settings → Secrets and variables → Actions**

Click "New repository secret" and add these:

| Name | Value |
|------|-------|
| `GMAIL_USER` | your-email@gmail.com |
| `GMAIL_PASSWORD` | 16-char app password |
| `RECIPIENT_EMAIL` | where-briefing@goes.com |
| `ANTHROPIC_API_KEY` | Your Claude API key |
| `TWITTER_API_KEY` | Your Twitter bearer token (if using) |
| `TWITTER_ACCOUNTS` | Optional: `handle1,handle2` |

### 5. Customize Sources (1 min)

Edit `config/sources.js` to add your Substack feeds:

```javascript
{
  name: 'My Newsletter',
  url: 'https://mynewsletter.substack.com/feed',
  category: 'Tech',
  keywords: ['AI', 'startup']
}
```

**Finding Substack RSS:**
Take URL `https://mynewsletter.substack.com` → Add `/feed`

## Test It (1 min)

1. Go to **Actions** tab in GitHub
2. Select **Daily Briefing**
3. Click **Run workflow**
4. Check email in ~2 minutes
5. ✅ Done!

## What Happens Next

- Briefing runs **automatically every day at 6am ET**
- Manual test runs available anytime from Actions tab
- Emails contain:
  - 8-15 curated articles
  - AI-generated summaries
  - Links to full articles
  - Organized by category

## Customization

**Change email time?**
Edit `.github/workflows/daily-briefing.yml`, line with `cron:`. Examples:
- `0 11 * * *` = 6am ET
- `0 12 * * *` = 7am ET

**Add more Twitter accounts?**
Edit `TWITTER_ACCOUNTS` secret: `handle1,handle2,handle3`

**Add more RSS feeds?**
Edit `config/sources.js` and add sources

## Troubleshooting

**Email not arriving?**
1. Check GitHub Actions logs (Actions tab)
2. Verify email credentials in secrets
3. Check spam folder

**Articles not showing?**
1. Verify RSS feed URLs are valid (test in browser)
2. Check ESPN API works
3. Review GitHub logs for errors

**GitHub Actions failing?**
- Click the workflow run
- Expand the failed step
- Read error message
- Common: wrong API key or Gmail password

## Support

See `README.md` for full documentation and troubleshooting.

---

**Next:** Go to GitHub and run your first test! 🚀
