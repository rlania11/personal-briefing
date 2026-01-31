const Summarizer = require('./summarizer');

/**
 * Generates formatted briefings from aggregated articles
 * Organizes content by category and creates HTML email template
 */
class BriefingGenerator {
  constructor(apiKey) {
    this.summarizer = new Summarizer(apiKey);
    this.categories = ['Sports', 'Tech', 'Business', 'Social'];
  }

  async generateBriefing(articles) {
    // Organize articles by category
    const organized = this.organizeByCategory(articles);

    // Add summaries to articles
    const withSummaries = await this.addSummaries(organized);

    // Generate HTML
    const html = this.generateHTML(withSummaries);

    return {
      html,
      organized: withSummaries,
      articleCount: articles.length
    };
  }

  organizeByCategory(articles) {
    const organized = {};

    for (const category of this.categories) {
      organized[category] = articles.filter(a => a.category === category);
    }

    return organized;
  }

  async addSummaries(organized) {
    const withSummaries = {};

    for (const [category, articles] of Object.entries(organized)) {
      withSummaries[category] = await Promise.all(
        articles.map(async (article) => ({
          ...article,
          summary: await this.summarizer.summarizeArticle(article)
        }))
      );
    }

    return withSummaries;
  }

  generateHTML(organized) {
    const date = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    let html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f5f5f5;
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
    }
    .header p {
      margin: 10px 0 0 0;
      opacity: 0.95;
    }
    .content {
      padding: 20px;
    }
    .section {
      margin-bottom: 30px;
    }
    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: #667eea;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
      margin-bottom: 15px;
    }
    .article {
      margin-bottom: 20px;
      padding: 15px;
      background-color: #f9f9f9;
      border-left: 4px solid #667eea;
      border-radius: 4px;
    }
    .article-title {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 8px 0;
      color: #222;
    }
    .article-summary {
      font-size: 14px;
      color: #555;
      margin: 0 0 10px 0;
      line-height: 1.5;
    }
    .article-meta {
      font-size: 12px;
      color: #999;
      margin: 0;
    }
    .article-link {
      display: inline-block;
      margin-top: 8px;
      padding: 6px 12px;
      background-color: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      font-size: 12px;
    }
    .article-link:hover {
      background-color: #764ba2;
    }
    .empty-section {
      color: #999;
      font-style: italic;
      padding: 15px;
    }
    .footer {
      background-color: #f5f5f5;
      padding: 15px 20px;
      text-align: center;
      font-size: 12px;
      color: #999;
      border-top: 1px solid #eee;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>📰 Daily Briefing</h1>
      <p>${date}</p>
    </div>
    <div class="content">`;

    // Add sections for each category
    for (const category of this.categories) {
      const articles = organized[category] || [];

      html += `<div class="section">
        <div class="section-title">${this.getCategoryEmoji(category)} ${category}</div>`;

      if (articles.length === 0) {
        html += `<div class="empty-section">No updates for this category today.</div>`;
      } else {
        for (const article of articles) {
          html += this.generateArticleHTML(article);
        }
      }

      html += `</div>`;
    }

    html += `
    </div>
    <div class="footer">
      <p>Personal Daily Briefing • Sent at 6:00 AM ET</p>
      <p><small>Your curated news digest from RSS, ESPN, Twitter, and more</small></p>
    </div>
  </div>
</body>
</html>`;

    return html;
  }

  generateArticleHTML(article) {
    return `<div class="article">
      <h3 class="article-title">${this.escapeHtml(article.title)}</h3>
      <p class="article-summary">${this.escapeHtml(article.summary)}</p>
      <p class="article-meta">
        <strong>Source:</strong> ${this.escapeHtml(article.source)} ${article.team ? `• ${this.escapeHtml(article.team)}` : ''}
      </p>
      ${article.url ? `<a href="${article.url}" class="article-link">Read More →</a>` : ''}
    </div>`;
  }

  getCategoryEmoji(category) {
    const emojis = {
      'Sports': '🏀',
      'Tech': '💻',
      'Business': '💼',
      'Social': '🐦'
    };
    return emojis[category] || '📌';
  }

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }
}

module.exports = BriefingGenerator;
