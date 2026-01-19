#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import fetch from 'node-fetch';

/**
 * DataForSEO MCP Server
 * Provides SEO research capabilities through DataForSEO API v3
 *
 * Token-optimized: Returns aggregated summaries by default to minimize LLM context usage
 */

const API_BASE_URL = 'https://api.dataforseo.com/v3';
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
const MAX_RETRIES = 3;

// Output format options
const OUTPUT_FORMATS = {
  SUMMARY: 'summary',   // Aggregated stats + top items (default, lowest tokens)
  COMPACT: 'compact',   // Top items only, no raw data
  FULL: 'full',         // Complete raw data (high token usage)
};

// In-memory cache
const cache = new Map();

// Get credentials from environment variables
const DATAFORSEO_LOGIN = process.env.DATAFORSEO_LOGIN;
const DATAFORSEO_PASSWORD = process.env.DATAFORSEO_PASSWORD;

/**
 * Sleep utility for retry backoff
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Create authentication header
 */
function getAuthHeader() {
  if (!DATAFORSEO_LOGIN || !DATAFORSEO_PASSWORD) {
    throw new Error('DataForSEO credentials not configured. Set DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD environment variables, then restart Claude Code.');
  }
  const auth = Buffer.from(`${DATAFORSEO_LOGIN}:${DATAFORSEO_PASSWORD}`).toString('base64');
  return { 'Authorization': `Basic ${auth}` };
}

/**
 * Make API request with retry logic
 */
async function apiRequest(endpoint, payload, retries = 0) {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        ...getAuthHeader(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    // Check response status
    if (data.status_code === 20000) {
      return data;
    }

    // Handle retryable errors
    if (data.status_code === 40300 || data.status_code === 50000 || data.status_code === 50100) {
      if (retries < MAX_RETRIES) {
        const delay = Math.pow(2, retries) * 1000; // Exponential backoff
        await sleep(delay);
        return apiRequest(endpoint, payload, retries + 1);
      }
    }

    // Non-retryable error
    throw new Error(`DataForSEO API error ${data.status_code}: ${data.status_message}`);
  } catch (error) {
    // Network errors - retry
    if (retries < MAX_RETRIES && error.message.includes('fetch')) {
      const delay = Math.pow(2, retries) * 1000;
      await sleep(delay);
      return apiRequest(endpoint, payload, retries + 1);
    }
    throw error;
  }
}

/**
 * Get from cache or fetch
 */
async function cachedRequest(cacheKey, fetchFn) {
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION_MS) {
    return { ...cached.data, _cached: true };
  }

  const data = await fetchFn();
  cache.set(cacheKey, { data, timestamp: Date.now() });
  return data;
}

/**
 * Aggregation helpers for token-efficient responses
 */

/**
 * Aggregate keyword data into summary statistics
 */
function aggregateKeywords(keywords) {
  if (!keywords || keywords.length === 0) {
    return { total: 0, totalVolume: 0, avgCompetition: 0, avgCpc: 0 };
  }

  const total = keywords.length;
  const totalVolume = keywords.reduce((sum, k) => sum + (k.search_volume || 0), 0);
  const avgCompetition = keywords.reduce((sum, k) => sum + (k.competition || 0), 0) / total;
  const avgCpc = keywords.reduce((sum, k) => sum + (k.cpc || 0), 0) / total;
  const highVolume = keywords.filter(k => k.search_volume >= 500).length;
  const lowCompetition = keywords.filter(k => (k.competition || 0) < 0.3).length;

  return {
    total,
    totalVolume,
    avgCompetition: Math.round(avgCompetition * 100) / 100,
    avgCpc: Math.round(avgCpc * 100) / 100,
    highVolumeCount: highVolume,
    lowCompetitionCount: lowCompetition,
    lowCompetitionPercent: Math.round((lowCompetition / total) * 100),
  };
}

/**
 * Categorize keywords by common patterns
 */
function categorizeKeywords(keywords, targetDomain) {
  const categories = {};

  // Extract domain name for brand detection
  const brandName = targetDomain.replace(/\.(com|net|org|au|co|io).*$/, '').replace(/^www\./, '');

  // Define category patterns
  const patterns = {
    local: ['perth', 'sydney', 'melbourne', 'brisbane', 'adelaide', 'hobart', 'darwin', 'canberra'],
    wedding: ['wedding', 'bride', 'groom', 'nuptial', 'marry', 'married'],
    portrait: ['portrait', 'headshot', 'family', 'maternity', 'newborn', 'baby'],
    elopement: ['elope', 'elopement', 'intimate'],
    destination: ['destination', 'travel', 'international'],
    commercial: ['commercial', 'corporate', 'product', 'real estate'],
    editorial: ['editorial', 'fashion', 'magazine'],
    video: ['video', 'videograph', 'film', 'cinema'],
  };

  for (const [category, terms] of Object.entries(patterns)) {
    const matches = keywords.filter(k =>
      terms.some(term => k.keyword.toLowerCase().includes(term))
    );
    if (matches.length > 0) {
      categories[category] = {
        count: matches.length,
        totalVolume: matches.reduce((sum, k) => sum + (k.search_volume || 0), 0),
        topKeywords: matches
          .sort((a, b) => (b.search_volume || 0) - (a.search_volume || 0))
          .slice(0, 3)
          .map(k => ({ keyword: k.keyword, volume: k.search_volume })),
      };
    }
  }

  return categories;
}

/**
 * Find high-opportunity keywords (high volume, low competition)
 */
function findOpportunities(keywords, limit = 10) {
  return keywords
    .filter(k => k.search_volume > 50 && (k.competition || 0) < 0.3)
    .sort((a, b) => (b.search_volume || 0) - (a.search_volume || 0))
    .slice(0, limit)
    .map(k => ({
      keyword: k.keyword,
      volume: k.search_volume,
      competition: Math.round((k.competition || 0) * 100) / 100,
      cpc: k.cpc || 0,
    }));
}

/**
 * Get top keywords by volume
 */
function getTopKeywords(keywords, limit = 15) {
  return keywords
    .sort((a, b) => (b.search_volume || 0) - (a.search_volume || 0))
    .slice(0, limit)
    .map(k => ({
      keyword: k.keyword,
      volume: k.search_volume,
      competition: Math.round((k.competition || 0) * 100) / 100,
      cpc: k.cpc || 0,
    }));
}

/**
 * Tool: Validate DataForSEO credentials
 */
async function validateCredentials() {
  try {
    const response = await fetch(`${API_BASE_URL}/appendix/user_data`, {
      method: 'GET',
      headers: getAuthHeader(),
    });

    const data = await response.json();

    if (data.status_code === 20000 && data.tasks && data.tasks[0]) {
      const task = data.tasks[0];
      return {
        valid: true,
        login: task.result?.[0]?.login || DATAFORSEO_LOGIN,
        balance: task.result?.[0]?.balance || 0,
        message: 'Credentials validated successfully',
      };
    }

    return {
      valid: false,
      message: data.status_message || 'Validation failed',
    };
  } catch (error) {
    return {
      valid: false,
      message: error.message,
    };
  }
}

/**
 * Tool: Research keywords
 */
async function researchKeywords(args) {
  const {
    keywords,
    location_code = 2840,
    language_code = 'en',
    search_engine = 'google',
  } = args;

  if (!Array.isArray(keywords) || keywords.length === 0) {
    throw new Error('keywords must be a non-empty array');
  }

  const cacheKey = `keywords_${search_engine}_${JSON.stringify(keywords)}_${location_code}_${language_code}`;

  return cachedRequest(cacheKey, async () => {
    const endpoint = `/keywords_data/${search_engine}/search_volume/live`;
    const payload = [{
      keywords,
      location_code,
      language_code,
    }];

    const response = await apiRequest(endpoint, payload);
    return {
      keywords: response.tasks[0].result || [],
      cost: response.tasks[0].cost || 0,
      cached: false,
    };
  });
}

/**
 * Tool: Analyze SERP
 */
async function analyzeSERP(args) {
  const {
    keyword,
    location_code = 2840,
    language_code = 'en',
    search_engine = 'google',
    device = 'desktop',
    depth = 10,
  } = args;

  if (!keyword) {
    throw new Error('keyword is required');
  }

  const cacheKey = `serp_${search_engine}_${keyword}_${location_code}_${language_code}_${device}_${depth}`;

  return cachedRequest(cacheKey, async () => {
    const endpoint = `/serp/${search_engine}/organic/live/regular`;
    const payload = [{
      keyword,
      location_code,
      language_code,
      device,
      depth,
    }];

    const response = await apiRequest(endpoint, payload);
    return {
      serp_data: response.tasks[0].result?.[0] || {},
      cost: response.tasks[0].cost || 0,
      cached: false,
    };
  });
}

/**
 * Tool: Get backlinks
 * TEMPORARILY DISABLED - requires additional DataForSEO subscription
 */
async function getBacklinks(args) {
  throw new Error(
    'Backlinks API requires additional subscription. ' +
    'This feature is temporarily disabled. ' +
    'Please contact support to enable backlink analysis. ' +
    'Alternative: Use competitor keyword analysis for SEO insights.'
  );
}

/**
 * Tool: Competitor keywords
 * Optimized for token efficiency with smart defaults and flexible analysis
 */
async function competitorKeywords(args) {
  const {
    target,
    location_code = 2840,
    language_code = 'en',
    search_engine = 'google',
    limit = 20,  // Reduced from 100 to 20 for token efficiency
    min_volume = 50,  // New: Minimum search volume filter
    output_format = OUTPUT_FORMATS.SUMMARY,
    top_keywords_limit = 15,
    opportunities_limit = 10,
  } = args;

  if (!target) {
    throw new Error('target domain is required');
  }

  // Use optimized API parameters with volume filtering
  const cacheKey = `competitor_${search_engine}_${target}_${location_code}_${language_code}_${min_volume}`;

  const rawData = await cachedRequest(cacheKey, async () => {
    const endpoint = `/keywords_data/${search_engine}/keywords_for_site/live`;
    const payload = [{
      target,
      location_code,
      language_code,
      limit: 1000, // Fetch more to enable better filtering
      filters: [
        ['search_volume', '>', min_volume]  // API-level volume filtering only
      ],
      order_by: ['search_volume,desc'],
      include_serp_info: true,
    }];

    const response = await apiRequest(endpoint, payload);
    return {
      keywords: response.tasks[0].result || [],
      cost: response.tasks[0].cost || 0,
      cached: false,
    };
  });

  // Apply limit after filtering
  const keywords = (rawData.keywords || []).slice(0, limit);

  // Enhanced opportunity analysis with flexible scoring
  const enhancedOpportunities = analyzeOpportunities(keywords, opportunities_limit);

  // Return based on output_format
  if (output_format === OUTPUT_FORMATS.FULL) {
    // Full data with all competition information
    return {
      target,
      output_format: 'full',
      keywords,
      total_count: rawData.keywords.length,
      filtered_count: keywords.length,
      min_volume_filter: min_volume,
      cost: rawData.cost,
      cached: rawData._cached || false,
      _note: 'All competition data available for custom analysis',
    };
  }

  if (output_format === OUTPUT_FORMATS.COMPACT) {
    // Top keywords with opportunity scoring
    return {
      target,
      output_format: 'compact',
      total_count: rawData.keywords.length,
      filtered_count: keywords.length,
      top_keywords: getTopKeywords(keywords, top_keywords_limit),
      opportunities: enhancedOpportunities,
      min_volume_filter: min_volume,
      cost: rawData.cost,
      cached: rawData._cached || false,
    };
  }

  // Default: SUMMARY format with enhanced analysis
  return {
    target,
    output_format: 'summary',
    summary: aggregateKeywords(keywords),
    categories: categorizeKeywords(keywords, target),
    top_keywords: getTopKeywords(keywords, top_keywords_limit),
    opportunities: enhancedOpportunities,
    competition_analysis: analyzeCompetitionDistribution(keywords),
    min_volume_filter: min_volume,
    filtered_count: keywords.length,
    total_available: rawData.keywords.length,
    cost: rawData.cost,
    cached: rawData._cached || false,
  };
}

/**
 * Enhanced opportunity analysis with flexible scoring
 */
function analyzeOpportunities(keywords, limit = 10) {
  if (!keywords || keywords.length === 0) {
    return [];
  }

  const scored = keywords.map(kw => {
    const volumeScore = Math.min(kw.search_volume / 1000, 10);
    const competitionScore = 1 - Math.min(kw.competition || 0, 0.8);
    const cpcFactor = Math.min((kw.cpc || 0) / 5, 2);

    return {
      keyword: kw.keyword,
      volume: kw.search_volume,
      competition: Math.round((kw.competition || 0) * 100) / 100,
      cpc: kw.cpc || 0,
      opportunity_score: Math.round(volumeScore * competitionScore * cpcFactor * 100) / 100,
      volume_opportunity: Math.round(kw.search_volume * competitionScore),
      commercial_value: Math.round(kw.search_volume * (kw.cpc || 0)),
      is_high_competition: (kw.competition || 0) > 0.7,
      is_low_volume: kw.search_volume < 100,
      position: kw.keyword_info?.serp_info?.position || null
    };
  });

  // Sort by opportunity score
  return scored
    .sort((a, b) => b.opportunity_score - a.opportunity_score)
    .slice(0, limit);
}

/**
 * Analyze competition distribution
 */
function analyzeCompetitionDistribution(keywords) {
  if (!keywords || keywords.length === 0) {
    return {
      low: 0,
      medium: 0,
      high: 0,
      very_high: 0
    };
  }

  const counts = {
    low: 0,
    medium: 0,
    high: 0,
    very_high: 0
  };

  keywords.forEach(kw => {
    const comp = kw.competition || 0;
    if (comp < 0.3) counts.low++;
    else if (comp < 0.6) counts.medium++;
    else if (comp < 0.8) counts.high++;
    else counts.very_high++;
  });

  const total = keywords.length;
  return {
    low: counts.low,
    low_percent: Math.round((counts.low / total) * 100),
    medium: counts.medium,
    medium_percent: Math.round((counts.medium / total) * 100),
    high: counts.high,
    high_percent: Math.round((counts.high / total) * 100),
    very_high: counts.very_high,
    very_high_percent: Math.round((counts.very_high / total) * 100),
    total_keywords: total
  };
}

/**
 * Tool: Quick SEO Audit
 * Combines keyword research + competitor analysis in one efficient call
 * Returns a compact, token-efficient summary suitable for SWOT analysis
 */
async function quickAudit(args) {
  const {
    target,
    primary_keyword,
    location_code = 2840,
    language_code = 'en',
    search_engine = 'google',
    serp_depth = 10,
  } = args;

  if (!target) {
    throw new Error('target domain is required');
  }

  const results = {
    target,
    location_code,
    language_code,
    audit_date: new Date().toISOString(),
    keyword_analysis: null,
    serp_analysis: null,
    competitor_profile: null,
    total_cost: 0,
  };

  // 1. If primary keyword provided, get keyword metrics and SERP
  if (primary_keyword) {
    try {
      const keywordData = await researchKeywords({
        keywords: [primary_keyword],
        location_code,
        language_code,
        search_engine,
      });

      if (keywordData.keywords && keywordData.keywords[0]) {
        const kw = keywordData.keywords[0];
        results.keyword_analysis = {
          keyword: primary_keyword,
          volume: kw.search_volume,
          competition: Math.round((kw.competition || 0) * 100) / 100,
          cpc: kw.cpc || 0,
          trend: calculateTrend(kw.monthly_searches),
        };
        results.total_cost += keywordData.cost || 0;
      }

      // Get SERP data
      const serpData = await analyzeSERP({
        keyword: primary_keyword,
        location_code,
        language_code,
        search_engine,
        depth: serp_depth,
      });

      if (serpData.serp_data && serpData.serp_data.items) {
        const items = serpData.serp_data.items.filter(i => i.type === 'organic');
        const targetPosition = items.findIndex(i =>
          i.domain && i.domain.includes(target.replace(/^www\./, ''))
        );

        results.serp_analysis = {
          keyword: primary_keyword,
          total_results: serpData.serp_data.se_results_count,
          top_results: items.slice(0, 10).map((item, idx) => ({
            position: idx + 1,
            domain: item.domain,
            title: item.title,
            is_target: item.domain && item.domain.includes(target.replace(/^www\./, '')),
          })),
          target_position: targetPosition >= 0 ? targetPosition + 1 : null,
        };
        results.total_cost += serpData.cost || 0;
      }
    } catch (error) {
      results.keyword_analysis = { error: error.message };
    }
  }

  // 2. Get competitor keyword profile (always)
  try {
    const competitorData = await competitorKeywords({
      target,
      location_code,
      language_code,
      search_engine,
      limit: 100,
      output_format: OUTPUT_FORMATS.SUMMARY,
    });

    results.competitor_profile = {
      summary: competitorData.summary,
      categories: competitorData.categories,
      top_keywords: competitorData.top_keywords.slice(0, 10),
      opportunities: competitorData.opportunities.slice(0, 5),
    };
    results.total_cost += competitorData.cost || 0;
  } catch (error) {
    results.competitor_profile = { error: error.message };
  }

  return results;
}

/**
 * Calculate trend from monthly searches
 */
function calculateTrend(monthlySearches) {
  if (!monthlySearches || monthlySearches.length < 2) {
    return 'unknown';
  }

  // Compare recent 3 months average to older 3 months average
  const sorted = [...monthlySearches].sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    return b.month - a.month;
  });

  const recent = sorted.slice(0, 3);
  const older = sorted.slice(3, 6);

  if (recent.length < 3 || older.length < 3) {
    return 'insufficient_data';
  }

  const recentAvg = recent.reduce((sum, m) => sum + (m.search_volume || 0), 0) / 3;
  const olderAvg = older.reduce((sum, m) => sum + (m.search_volume || 0), 0) / 3;

  if (olderAvg === 0) return 'new';

  const change = ((recentAvg - olderAvg) / olderAvg) * 100;

  if (change > 15) return 'growing';
  if (change < -15) return 'declining';
  return 'stable';
}

/**
 * MCP Server Setup
 */
const server = new Server(
  {
    name: 'dataforseo',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * List available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'dataforseo_validate_credentials',
        description: 'Validate DataForSEO API credentials and check account balance',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'dataforseo_research_keywords',
        description: 'Research keywords with search volume, competition, CPC, and trend data',
        inputSchema: {
          type: 'object',
          properties: {
            keywords: {
              type: 'array',
              items: { type: 'string' },
              description: 'Array of keywords to research',
            },
            location_code: {
              type: 'number',
              description: 'Location code (default: 2840 for USA)',
            },
            language_code: {
              type: 'string',
              description: 'Language code (default: en)',
            },
            search_engine: {
              type: 'string',
              description: 'Search engine (default: google)',
              enum: ['google', 'bing', 'yahoo'],
            },
          },
          required: ['keywords'],
        },
      },
      {
        name: 'dataforseo_analyze_serp',
        description: 'Analyze search engine results pages for target queries',
        inputSchema: {
          type: 'object',
          properties: {
            keyword: {
              type: 'string',
              description: 'Search query to analyze',
            },
            location_code: {
              type: 'number',
              description: 'Location code (default: 2840 for USA)',
            },
            language_code: {
              type: 'string',
              description: 'Language code (default: en)',
            },
            search_engine: {
              type: 'string',
              description: 'Search engine (default: google)',
              enum: ['google', 'bing', 'yahoo'],
            },
            device: {
              type: 'string',
              description: 'Device type (default: desktop)',
              enum: ['desktop', 'mobile'],
            },
            depth: {
              type: 'number',
              description: 'Number of results to analyze (default: 10)',
            },
          },
          required: ['keyword'],
        },
      },
      {
        name: 'dataforseo_get_backlinks',
        description: 'Get backlink profile for a domain or URL',
        inputSchema: {
          type: 'object',
          properties: {
            target: {
              type: 'string',
              description: 'Target domain or URL to analyze',
            },
            mode: {
              type: 'string',
              description: 'Backlink mode (default: one_per_domain)',
              enum: ['as_is', 'one_per_domain', 'one_per_anchor'],
            },
            limit: {
              type: 'number',
              description: 'Maximum number of backlinks to return (default: 50)',
            },
            backlinks_status_type: {
              type: 'string',
              description: 'Status type (default: live)',
              enum: ['live', 'lost', 'all'],
            },
          },
          required: ['target'],
        },
      },
      {
        name: 'dataforseo_competitor_keywords',
        description: 'Find keywords that a competitor domain ranks for (optimized for token efficiency)',
        inputSchema: {
          type: 'object',
          properties: {
            target: {
              type: 'string',
              description: 'Competitor domain to analyze',
            },
            location_code: {
              type: 'number',
              description: 'Location code (default: 2840 for USA)',
            },
            language_code: {
              type: 'string',
              description: 'Language code (default: en)',
            },
            search_engine: {
              type: 'string',
              description: 'Search engine (default: google)',
              enum: ['google', 'bing', 'yahoo'],
            },
            limit: {
              type: 'number',
              description: 'Maximum keywords to return (default: 20, reduced from 100 for efficiency)',
              default: 20,
            },
            min_volume: {
              type: 'number',
              description: 'Minimum search volume filter (default: 50, filters low-value keywords)',
              default: 50,
            },
            output_format: {
              type: 'string',
              description: 'Output format: summary (default), compact, or full',
              enum: ['summary', 'compact', 'full'],
            },
            top_keywords_limit: {
              type: 'number',
              description: 'Number of top keywords to include (default: 15)',
            },
            opportunities_limit: {
              type: 'number',
              description: 'Number of opportunity keywords to include (default: 10)',
            },
          },
          required: ['target'],
        },
      },
      {
        name: 'dataforseo_quick_audit',
        description: 'Perform a comprehensive SEO audit with keyword analysis, SERP analysis, and competitor profiling in one efficient call',
        inputSchema: {
          type: 'object',
          properties: {
            target: {
              type: 'string',
              description: 'Domain to audit',
            },
            primary_keyword: {
              type: 'string',
              description: 'Primary keyword to analyze (optional)',
            },
            location_code: {
              type: 'number',
              description: 'Location code (default: 2840 for USA)',
            },
            language_code: {
              type: 'string',
              description: 'Language code (default: en)',
            },
            search_engine: {
              type: 'string',
              description: 'Search engine (default: google)',
              enum: ['google', 'bing', 'yahoo'],
            },
            serp_depth: {
              type: 'number',
              description: 'SERP analysis depth (default: 10)',
            },
          },
          required: ['target'],
        },
      },
    ],
  };
});

/**
 * Handle tool calls
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const { name, arguments: args } = request.params;

    let result;
    switch (name) {
      case 'dataforseo_validate_credentials':
        result = await validateCredentials();
        break;

      case 'dataforseo_research_keywords':
        result = await researchKeywords(args);
        break;

      case 'dataforseo_analyze_serp':
        result = await analyzeSERP(args);
        break;

      case 'dataforseo_get_backlinks':
        result = await getBacklinks(args);
        break;

      case 'dataforseo_competitor_keywords':
        result = await competitorKeywords(args);
        break;

      case 'dataforseo_quick_audit':
        result = await quickAudit(args);
        break;

      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            error: error.message,
            stack: error.stack,
          }, null, 2),
        },
      ],
      isError: true,
    };
  }
});

/**
 * Start server
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('DataForSEO MCP server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
