# Personal Daily Briefing

A free, secure daily briefing application that emails you curated content summaries every morning at 6am ET. The briefing aggregates news from your interests:

- **Sports**: Boston Celtics, New England Patriots, UConn Men's Basketball
- **Technology**: AI, consumer gadgets, ecommerce
- **Business**: New Balance news
- **Social**: Twitter/X account monitoring

## Features

✅ **Completely Free**: Uses only free tiers of services
✅ **Secure**: No hardcoded credentials, uses environment variables
✅ **Automated**: Runs on GitHub Actions (no server needed)
✅ **Smart**: AI-powered summaries via Claude API
✅ **Customizable**: Easy to add/remove sources and accounts
✅ **Beautiful**: Clean HTML email design

## Architecture

```
┌─────────────────────────────────────────┐
│     GitHub Actions (6am ET daily)       │
├─────────────────────────────────────────┤
│          Content Aggregation            │
│  ├─ RSS Feeds (Substack, News)         │
│  ├─ ESPN API (Sports Data)             │
│  └─ Twitter API (Account Monitoring)   │
├─────────────────────────────────────────┤
│      Claude API (AI Summaries)          │
├─────────────────────────────────────────┤
│     Gmail SMTP (Send Email)             │
└─────────────────────────────────────────┘
```

## Setup Instructions

### Step 1: Prerequisites

1. **GitHub Account** - Free at github.com
2. **Gmail Account** - Any Gmail address
3. **Claude API Key** - Free tier at console.anthropic.com
4. **Twitter API Key** (Optional) - For X/Twitter monitoring

### Step 2: Create GitHub Repository

1. Create a new public repository on GitHub named `personal-briefing`
2. Clone it locally or upload the files in this directory
3. Push all files to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Personal briefing application"
git remote add origin https://github.com/YOUR_USERNAME/personal-briefing.git
git push -u origin main
```

### Step 3: Configure Gmail

1. Go to https://myaccount.google.com/security
2. Enable "2-Step Verification" if not already enabled
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and "Windows Computer" (or any option)
5. Copy the generated 16-character App Password
6. This is your `GMAIL_PASSWORD` (NOT your main Gmail password)

### Step 4: Get API Keys

**Claude API:**
1. Visit https://console.anthropic.com/
2. Create an account or log in
3. Go to API keys
4. Create new API key
5. Copy it (you can set free spending limit of $5/month)

**Twitter API (Optional but recommended):**
1. Visit https://developer.twitter.com/
2. Create an app
3. Go to Keys and tokens
4. Generate Bearer Token
5. Copy the bearer token

### Step 5: Add GitHub Secrets

1. Go to your GitHub repository
2. Click Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Add each secret:

| Secret Name | Value |
|---|---|
| `GMAIL_USER` | Your Gmail address (e.g., john@gmail.com) |
| `GMAIL_PASSWORD` | 16-char App Password from Step 3 |
| `RECIPIENT_EMAIL` | Where briefing should be sent |
| `ANTHROPIC_API_KEY` | Your Claude API key |
| `TWITTER_API_KEY` | Your Twitter bearer token (optional) |
| `TWITTER_ACCOUNTS` | Comma-separated handles: `handle1,handle2,handle3` |

**Important**: Never commit these secrets to git. They're stored securely in GitHub.

### Step 6: Customize Sources

Edit `config/sources.js` to customize RSS feeds and keywords:

```javascript
{
  name: 'Your Newsletter',
  url: 'https://yoursubstack.com/feed',
  category: 'Tech',
  keywords: ['AI', 'startup']
}
```

**To find Substack RSS feeds:**
1. Visit the newsletter: `https://newsletter-name.substack.com`
2. Append `/feed` to get: `https://newsletter-name.substack.com/feed`

### Step 7: Test the Setup

1. Go to GitHub repository → Actions tab
2. Select "Daily Briefing" workflow
3. Click "Run workflow"
4. Check your email within a few minutes
5. If successful, it will send daily at 6am ET

## Workflow Overview

### What Happens Each Day

**6:00 AM ET** - GitHub Actions triggers automatically:

1. **Content Aggregation** (1-2 min)
   - Fetches RSS feeds
   - Gets latest sports scores from ESPN
   - Monitors your Twitter accounts

2. **AI Summarization** (1-2 min)
   - Summarizes each article to 2-3 sentences
   - Uses Claude API efficiently

3. **Email Generation** (10 sec)
   - Organizes content by category
   - Creates beautiful HTML template

4. **Send** (5 sec)
   - Sends via Gmail SMTP
   - Logs success in GitHub Actions

### Manual Testing

Run manually anytime:

1. Go to Actions → Daily Briefing
2. "Run workflow" button
3. Check your email
4. View logs if needed

## Customization

### Adding More RSS Feeds

Edit `config/sources.js`:

```javascript
{
  name: 'Newsletter Name',
  url: 'https://newsletter.substack.com/feed',
  category: 'Tech',
  keywords: ['AI', 'machine learning'] // Empty = all posts
}
```

### Adding Twitter Accounts

Update `TWITTER_ACCOUNTS` secret in GitHub:
- Example: `nytimes,espn,techcrunch`
- Separate with commas, no spaces

### Changing Email Send Time

Edit `.github/workflows/daily-briefing.yml`:

```yaml
- cron: '0 11 * * *'  # Change this line
```

Examples:
- `0 11 * * *` = 6am ET (11am UTC)
- `0 12 * * *` = 7am ET (12pm UTC)
- `0 7 * * *` = 2am ET (7am UTC)

## Security Best Practices

✅ **Implemented:**
- No credentials in code
- All secrets in GitHub encrypted
- No eval() or dynamic code execution
- Input validation on all external data
- HTTPS-only API calls

✅ **What You Should Do:**
- Keep GitHub token secure
- Rotate API keys annually
- Never share `.env` file
- Use App Passwords, not main Gmail password
- Monitor GitHub Actions logs for errors

## Troubleshooting

### Email not arriving?

1. Check GitHub Actions logs (Actions tab)
2. Verify Gmail credentials are correct
3. Check RECIPIENT_EMAIL is valid
4. Look for emails in Spam folder
5. Verify Gmail App Password (not main password)

### No articles showing?

1. Check RSS feed URLs are valid
2. Verify ESPN API is accessible
3. Check Twitter API key if enabled
4. Review aggregator.js for filters

### API rate limits?

- **ESPN**: Unlimited (no auth)
- **Claude**: Check usage at console.anthropic.com
- **Twitter**: 500K tweets/month (plenty)
- **Gmail**: Unlimited SMTP

### GitHub Actions failing?

Check the workflow logs:
1. Actions tab
2. Click the failed workflow
3. Expand the step that failed
4. Check error messages

Common issues:
- Missing or incorrect API keys
- Invalid RSS feed URLs
- Gmail App Password incorrect

## Dependencies

All are free with generous limits:

| Package | Purpose | Free Tier |
|---|---|---|
| `nodemailer` | Email sending | Unlimited |
| `axios` | HTTP requests | Unlimited |
| `rss-parser` | Parse RSS feeds | Unlimited |
| `cheerio` | HTML parsing | Unlimited |
| `@anthropic-ai/sdk` | Claude API | $5/month free |
| GitHub Actions | Scheduler | Unlimited for public repos |
| Gmail SMTP | Email | Unlimited |
| ESPN API | Sports data | Free, no auth required |
| Twitter API v2 | Social data | Free tier |

## Project Structure

```
personal-briefing/
├── src/
│   ├── main.js              # Entry point
│   ├── aggregator.js        # Content aggregation
│   ├── briefing-generator.js # HTML creation
│   ├── email-service.js     # Gmail SMTP
│   ├── summarizer.js        # Claude AI summaries
│   └── sources/
│       ├── rss-fetcher.js   # Substack/RSS feeds
│       ├── espn-fetcher.js  # Sports data
│       └── twitter-fetcher.js # X/Twitter monitoring
├── config/
│   └── sources.js           # Content source configuration
├── .github/workflows/
│   └── daily-briefing.yml   # GitHub Actions scheduler
├── .env.example             # Configuration template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies
└── README.md                # This file
```

## Support & Issues

For problems:

1. Check GitHub Actions logs for error messages
2. Verify all API keys are correct
3. Test RSS feeds directly in a browser
4. Review the troubleshooting section above

## Future Enhancements

Possible additions (not included in v1):
- LinkedIn content scraping
- Customizable email schedule per day
- Multiple recipient emails
- Preference settings UI
- Article rating/feedback
- Mobile-friendly RSS app view

## License

This project is provided as-is for personal use.

---

**Happy briefing! 📰**

Questions? Check the troubleshooting section or review the source code comments.
