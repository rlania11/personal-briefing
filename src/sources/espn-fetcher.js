const axios = require('axios');

/**
 * Fetches sports data from ESPN API
 * Supports teams: Boston Celtics, New England Patriots, UConn Men's Basketball
 */
class ESPNFetcher {
  constructor() {
    this.baseUrl = 'https://site.api.espn.com/apis/site/v2/sports';
    this.timeout = 5000;
  }

  async fetchAll() {
    const articles = [];

    try {
      // Fetch Celtics data
      const celticsNews = await this.fetchTeamNews('nba', 'boston-celtics');
      articles.push(...celticsNews);

      // Fetch Patriots data
      const patriotsNews = await this.fetchTeamNews('nfl', 'new-england-patriots');
      articles.push(...patriotsNews);

      // Fetch UConn Men's Basketball data
      const uconnNews = await this.fetchTeamNews('mens-college-basketball', 'uconn');
      articles.push(...uconnNews);
    } catch (error) {
      console.error('Error fetching ESPN data:', error.message);
    }

    return articles;
  }

  async fetchTeamNews(sport, teamId) {
    try {
      const url = `${this.baseUrl}/${sport}/teams/${teamId}`;
      const response = await axios.get(url, { timeout: this.timeout });
      const articles = [];

      const team = response.data.team || {};
      const articles_data = response.data.articles || [];

      // Process articles/news
      for (const article of articles_data.slice(0, 5)) {
        articles.push({
          id: `espn-${sport}-${article.id || article.headline}`,
          title: article.headline || 'Untitled',
          description: article.description || '',
          url: article.links?.[0]?.href || '',
          source: 'ESPN',
          category: 'Sports',
          publishedAt: new Date(article.published || Date.now()),
          type: 'espn',
          sport: sport,
          team: team.name || teamId
        });
      }

      // Get upcoming games/schedule
      const games = response.data.events || [];
      for (const game of games.slice(0, 3)) {
        if (game.status?.type?.state !== 'pre') continue; // Only upcoming games

        articles.push({
          id: `espn-game-${game.id}`,
          title: `${game.name || 'Upcoming Game'} - ${game.competitions?.[0]?.date || ''}`,
          description: `${team.name || 'Team'} vs ${this.getOpponent(game, teamId)}`,
          url: game.links?.[0]?.href || '',
          source: 'ESPN',
          category: 'Sports',
          publishedAt: new Date(game.date || Date.now()),
          type: 'espn-game',
          sport: sport,
          team: team.name || teamId
        });
      }

      return articles;
    } catch (error) {
      console.error(`Error fetching ${sport} data for ${teamId}:`, error.message);
      return [];
    }
  }

  getOpponent(game, teamId) {
    const competition = game.competitions?.[0];
    if (!competition) return 'TBD';

    const competitors = competition.competitors || [];
    const opponent = competitors.find(c => c.id !== teamId);
    return opponent?.team?.displayName || 'Opponent';
  }
}

module.exports = ESPNFetcher;
