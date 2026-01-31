const Parser = require('rss-parser');
const axios = require('axios');

const parser = new Parser();

/**
 * Fetches and parses RSS feeds from Substack and other sources
 */
class RSSFetcher {
  constructor(sources) {
    this.sources = sources;
  }

  async fetchAll() {
    const articles = [];

    for (const source of this.sources) {
      try {
        const items = await this.fetchFeed(source.url, source.category, source.keywords);
        articles.push(...items);
      } catch (error) {
        console.error(`Error fetching RSS feed from ${source.url}:`, error.message);
      }
    }

    return articles;
  }

  async fetchFeed(feedUrl, category, keywords = []) {
    try {
      const feed = await parser.parseURL(feedUrl);
      const articles = [];

      // Process each item in the feed
      for (const item of feed.items) {
        // Check if item matches keywords
        const matchesKeywords = this.matchesKeywords(item, keywords);

        if (matchesKeywords) {
          articles.push({
            id: `rss-${item.pubDate}-${item.title.substring(0, 20)}`,
            title: item.title || 'Untitled',
            description: item.content || item.summary || item.description || '',
            url: item.link || '',
            source: feed.title || 'RSS Feed',
            category: category,
            publishedAt: new Date(item.pubDate || Date.now()),
            type: 'rss',
            sourceFeed: feedUrl
          });
        }
      }

      return articles;
    } catch (error) {
      throw new Error(`Failed to parse feed ${feedUrl}: ${error.message}`);
    }
  }

  matchesKeywords(item, keywords = []) {
    if (keywords.length === 0) return true;

    const content = `${item.title || ''} ${item.content || ''} ${item.summary || ''}`.toLowerCase();

    return keywords.some(keyword => content.includes(keyword.toLowerCase()));
  }
}

module.exports = RSSFetcher;
