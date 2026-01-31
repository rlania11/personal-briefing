const axios = require('axios');

/**
 * Fetches tweets from specific accounts using Twitter API v2
 * Requires Twitter API bearer token
 */
class TwitterFetcher {
  constructor(bearerToken, accountHandles = []) {
    this.bearerToken = bearerToken;
    this.accountHandles = accountHandles;
    this.apiBaseUrl = 'https://api.twitter.com/2';
    this.timeout = 10000;
  }

  async fetchAll() {
    if (!this.bearerToken) {
      console.warn('Twitter API bearer token not provided. Skipping Twitter fetches.');
      return [];
    }

    const articles = [];

    for (const handle of this.accountHandles) {
      try {
        const tweets = await this.fetchAccountTweets(handle);
        articles.push(...tweets);
      } catch (error) {
        console.error(`Error fetching tweets from @${handle}:`, error.message);
      }
    }

    return articles;
  }

  async fetchAccountTweets(handle) {
    try {
      // Get user ID from handle
      const userId = await this.getUserId(handle);
      if (!userId) {
        console.warn(`Could not find user ID for @${handle}`);
        return [];
      }

      // Get recent tweets
      const url = `${this.apiBaseUrl}/users/${userId}/tweets`;
      const params = {
        max_results: 10,
        'tweet.fields': 'created_at,public_metrics',
        expansions: 'author_id',
        'user.fields': 'name,username'
      };

      const response = await axios.get(url, {
        headers: this.getHeaders(),
        params,
        timeout: this.timeout
      });

      const tweets = [];
      const data = response.data.data || [];

      for (const tweet of data) {
        // Skip retweets and replies
        if (tweet.text.startsWith('RT @') || tweet.text.startsWith('@')) {
          continue;
        }

        tweets.push({
          id: `twitter-${tweet.id}`,
          title: `Tweet from @${handle}`,
          description: tweet.text,
          url: `https://twitter.com/${handle}/status/${tweet.id}`,
          source: 'X/Twitter',
          category: 'Social',
          publishedAt: new Date(tweet.created_at),
          type: 'twitter',
          author: handle,
          engagement: tweet.public_metrics || { like_count: 0, retweet_count: 0 }
        });
      }

      return tweets;
    } catch (error) {
      throw new Error(`Failed to fetch tweets from @${handle}: ${error.message}`);
    }
  }

  async getUserId(handle) {
    try {
      const url = `${this.apiBaseUrl}/users/by/username/${handle}`;
      const response = await axios.get(url, {
        headers: this.getHeaders(),
        timeout: this.timeout
      });

      return response.data.data?.id;
    } catch (error) {
      console.error(`Error getting user ID for @${handle}:`, error.message);
      return null;
    }
  }

  getHeaders() {
    return {
      'Authorization': `Bearer ${this.bearerToken}`,
      'User-Agent': 'PersonalBriefing/1.0'
    };
  }

  setAccountHandles(handles) {
    this.accountHandles = handles;
  }
}

module.exports = TwitterFetcher;
