require('dotenv').config();

const Aggregator = require('./aggregator');
const BriefingGenerator = require('./briefing-generator');
const EmailService = require('./email-service');
const { getSources } = require('../config/sources');

/**
 * Main entry point for the daily briefing application
 */
async function runBriefing() {
  console.log('=== Daily Briefing Started ===');
  console.log('Time:', new Date().toISOString());

  // Validate environment variables
  const requiredEnvVars = ['GMAIL_USER', 'GMAIL_PASSWORD', 'RECIPIENT_EMAIL', 'ANTHROPIC_API_KEY'];
  const missing = requiredEnvVars.filter(v => !process.env[v]);

  if (missing.length > 0) {
    console.error('Missing required environment variables:', missing.join(', '));
    process.exit(1);
  }

  try {
    // Get configuration
    const config = {
      rssSources: getSources(),
      twitterApiKey: process.env.TWITTER_API_KEY || null,
      twitterAccounts: (process.env.TWITTER_ACCOUNTS || '').split(',').filter(h => h.trim())
    };

    // Step 1: Aggregate content from all sources
    const aggregator = new Aggregator(config);
    const articles = await aggregator.fetchAll();

    if (articles.length === 0) {
      console.warn('No articles found in any source');
    }

    // Step 2: Limit articles per category (roughly 8-15 total)
    const limitedArticles = aggregator.limitByCategory(articles, 3);
    console.log(`Limiting to ${limitedArticles.length} articles for briefing`);

    // Step 3: Generate briefing HTML
    const generator = new BriefingGenerator(process.env.ANTHROPIC_API_KEY);
    const briefing = await generator.generateBriefing(limitedArticles);
    console.log(`Briefing generated with ${briefing.articleCount} articles`);

    // Step 4: Send email
    const emailService = new EmailService(
      process.env.GMAIL_USER,
      process.env.GMAIL_PASSWORD
    );

    // Verify connection
    await emailService.verifyConnection();

    // Send briefing
    const result = await emailService.sendBriefing(
      process.env.RECIPIENT_EMAIL,
      briefing.html
    );

    console.log('=== Daily Briefing Completed Successfully ===');
    console.log('Email sent at:', result.timestamp);
    console.log('Message ID:', result.messageId);

    return result;
  } catch (error) {
    console.error('=== Daily Briefing Failed ===');
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

// Run the briefing
runBriefing();
