const Anthropic = require('@anthropic-ai/sdk');

/**
 * Summarizes articles using Claude API
 * Generates 2-3 sentence summaries for each article
 */
class Summarizer {
  constructor(apiKey) {
    this.client = new Anthropic({ apiKey });
    this.model = 'claude-3-5-haiku-20241022'; // Fast, efficient model for summaries
    this.maxTokens = 150;
  }

  async summarizeArticle(article) {
    // Skip if no content to summarize
    if (!article.description && !article.title) {
      return 'No content available.';
    }

    try {
      const content = `${article.title}. ${article.description}`;

      const message = await this.client.messages.create({
        model: this.model,
        max_tokens: this.maxTokens,
        messages: [
          {
            role: 'user',
            content: `Summarize the following article in 2-3 sentences. Keep it concise and factual:\n\n${content}`
          }
        ]
      });

      // Extract text from response
      const summary = message.content[0].type === 'text'
        ? message.content[0].text
        : 'Unable to generate summary';

      return summary;
    } catch (error) {
      console.error('Error summarizing article:', error.message);
      // Fallback: return truncated description
      return (article.description || article.title).substring(0, 200) + '...';
    }
  }

  async summarizeMultiple(articles, batchSize = 5) {
    const summaries = [];

    // Process in batches to avoid rate limiting
    for (let i = 0; i < articles.length; i += batchSize) {
      const batch = articles.slice(i, i + batchSize);

      const batchSummaries = await Promise.all(
        batch.map(article => this.summarizeArticle(article))
      );

      summaries.push(...batchSummaries);

      // Small delay between batches
      if (i + batchSize < articles.length) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    return summaries;
  }
}

module.exports = Summarizer;
