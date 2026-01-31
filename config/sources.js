/**
 * Configuration for content sources
 * Add or remove Substack RSS feeds as needed
 */

function getSources() {
  return [
    // === TECHNOLOGY & AI ===
    {
      name: 'The Neuron',
      url: 'https://www.theneurondaily.com/feed',
      category: 'Tech',
      keywords: ['AI', 'artificial intelligence', 'machine learning', 'tech', 'startup']
    },
    {
      name: 'Interconnected',
      url: 'https://interconnected.org/home/feed',
      category: 'Tech',
      keywords: ['AI', 'technology', 'gadgets', 'innovation']
    },
    {
      name: 'Every',
      url: 'https://every.to/feed',
      category: 'Tech',
      keywords: ['AI', 'ecommerce', 'business', 'technology']
    },

    // === ECOMMERCE & BUSINESS ===
    {
      name: 'Marketplace Pulse',
      url: 'https://newsletter.pragmaticengineer.com/feed',
      category: 'Business',
      keywords: ['ecommerce', 'marketplace', 'commerce', 'business', 'recommerce', 'agentic']
    },
    {
      name: 'Retail Tech News',
      url: 'https://feeds.bloomberg.com/markets/news.rss',
      category: 'Business',
      keywords: ['retail', 'ecommerce', 'commerce', 'consumer', 'marketplace']
    },

    // === SPORTS ===
    {
      name: 'ESPN Celtics Feed',
      url: 'https://feeds.sports-reference.com/rss/nba/boston-celtics.rss',
      category: 'Sports',
      keywords: ['Celtics', 'NBA', 'basketball']
    },
    {
      name: 'ESPN Patriots Feed',
      url: 'https://feeds.sports-reference.com/rss/nfl/new-england-patriots.rss',
      category: 'Sports',
      keywords: ['Patriots', 'NFL', 'football']
    },
    {
      name: 'NCAA Basketball Feed',
      url: 'https://feeds.sports-reference.com/rss/cbb/uconn-huskies.rss',
      category: 'Sports',
      keywords: ['UConn', 'Huskies', 'college basketball']
    },

    // === NEW BALANCE ===
    {
      name: 'Business Wire - New Balance',
      url: 'https://feeds.businesswire.com/releases/NewBalance/rss?channel=2&tags=3',
      category: 'Business',
      keywords: ['New Balance', 'apparel', 'footwear', 'sports']
    },
    {
      name: 'Sneaker News',
      url: 'https://www.sneakernews.com/feed/',
      category: 'Business',
      keywords: ['New Balance', 'sneakers', 'footwear', 'apparel']
    }
  ];
}

/**
 * Add more sources by following this pattern:
 * {
 *   name: 'Display name',
 *   url: 'RSS feed URL',
 *   category: 'Sports|Tech|Business|Social',
 *   keywords: ['keyword1', 'keyword2'] // Leave empty for all posts
 * }
 *
 * To find Substack RSS feeds:
 * 1. Visit the Substack publication
 * 2. Go to the publications's main page
 * 3. Append /feed to the URL
 * Example: https://example.substack.com/feed
 */

module.exports = { getSources };
