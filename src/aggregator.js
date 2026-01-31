const RSSFetcher = require('./sources/rss-fetcher');
const ESPNFetcher = require('./sources/espn-fetcher');
const TwitterFetcher = require('./sources/twitter-fetcher');

/**
 * Main aggregator that collects content from all sources
 */
class Aggregator {
  constructor(config) {
    this.config = config;
    this.rssFetcher = new RSSFetcher(config.rssSources || []);
    this.espnFetcher = new ESPNFetcher();
    this.twitterFetcher = new TwitterFetcher(
      config.twitterApiKey,
      config.twitterAccounts || []
    );
  }

  async fetchAll() {
    console.log('Starting content aggregation...');
    const articles = [];

    try {
      // Fetch RSS feeds
      console.log('Fetching RSS feeds...');
      const rssArticles = await this.rssFetcher.fetchAll();
      articles.push(...rssArticles);
      console.log(`Found ${rssArticles.length} RSS articles`);
    } catch (error) {
      console.error('Error fetching RSS:', error.message);
    }

    try {
      // Fetch ESPN data
      console.log('Fetching ESPN sports data...');
      const espnArticles = await this.espnFetcher.fetchAll();
      articles.push(...espnArticles);
      console.log(`Found ${espnArticles.length} ESPN articles`);
    } catch (error) {
      console.error('Error fetching ESPN:', error.message);
    }

    try {
      // Fetch Twitter data
      console.log('Fetching Twitter/X data...');
      const twitterArticles = await this.twitterFetcher.fetchAll();
      articles.push(...twitterArticles);
      console.log(`Found ${twitterArticles.length} Twitter articles`);
    } catch (error) {
      console.error('Error fetching Twitter:', error.message);
    }

    console.log(`Total articles collected: ${articles.length}`);

    // Remove duplicates by title/content
    const unique = this.removeDuplicates(articles);
    console.log(`After deduplication: ${unique.length} articles`);

    // Sort by date (newest first)
    unique.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

    return unique;
  }

  removeDuplicates(articles) {
    const seen = new Set();
    const unique = [];

    for (const article of articles) {
      // Create a simple hash of title + source to detect duplicates
      const key = `${article.title}-${article.source}`.toLowerCase();

      if (!seen.has(key)) {
        seen.add(key);
        unique.push(article);
      }
    }

    return unique;
  }

  limitByCategory(articles, maxPerCategory = 3) {
    const limited = {};

    for (const article of articles) {
      const category = article.category || 'Other';
      if (!limited[category]) {
        limited[category] = [];
      }

      if (limited[category].length < maxPerCategory) {
        limited[category].push(article);
      }
    }

    // Flatten back to array
    return Object.values(limited).flat();
  }
}

module.exports = Aggregator;
