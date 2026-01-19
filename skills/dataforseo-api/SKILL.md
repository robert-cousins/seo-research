---
name: dataforseo-api
description: This skill should be used when the user asks about "dataforseo api", "search volume data", "keyword metrics", "serp data", "backlink data", "api authentication", "rate limiting", or when implementing SEO research features that interact with the DataForSEO API v3.
---

# DataForSEO API Usage

## Overview

The DataForSEO API v3 provides comprehensive SEO data including keyword research, SERP analysis, backlink intelligence, and competitive insights. This skill provides essential patterns and best practices for integrating with the DataForSEO API effectively.

**API Base URL**: `https://api.dataforseo.com/v3/`

**Documentation**: https://docs.dataforseo.com/v3/

## Authentication

DataForSEO uses HTTP Basic Authentication with login and password credentials.

### Authentication Pattern

```javascript
const auth = Buffer.from(`${login}:${password}`).toString('base64');
const headers = {
  'Authorization': `Basic ${auth}`,
  'Content-Type': 'application/json'
};
```

### Credential Sources

Retrieve credentials from settings in the following priority order:

1. **Profile-specific credentials** (when user specifies a profile):
   ```yaml
   profiles:
     production:
       api_login: "prod-login"
       api_password: "prod-password"
   ```

2. **Default credentials**:
   ```yaml
   api_login: "default-login"
   api_password: "default-password"
   ```

3. **Environment variables** (MCP server):
   - `DATAFORSEO_LOGIN`
   - `DATAFORSEO_PASSWORD`

Always validate credentials before making requests. Use the `/appendix/user_data` endpoint to verify authentication and check account balance.

## Core API Endpoints

### Keyword Research

**Endpoint**: `POST /keywords_data/{search_engine}/search_volume/live`

Retrieve search volume, competition, CPC, and trend data for keywords.

**Key Parameters**:
- `keywords` (array, required): List of keywords to analyze
- `location_code` (integer): Geographic location (e.g., 2840 for USA)
- `language_code` (string): Language (e.g., "en")
- `search_partners` (boolean): Include search partner data

**Response Data**:
- `search_volume`: Monthly search volume
- `competition`: Competition level (0.0 to 1.0)
- `cpc`: Cost per click in USD
- `monthly_searches`: 12-month trend data

### SERP Analysis

**Endpoint**: `POST /serp/{search_engine}/live/advanced`

Analyze search engine results pages for specific queries.

**Key Parameters**:
- `keyword` (string, required): Search query
- `location_code` (integer): Geographic location
- `language_code` (string): Language
- `depth` (integer): Number of results (max 700)
- `device` (string): "desktop" or "mobile"

**Response Data**:
- `items`: Array of SERP items (organic results, ads, featured snippets)
- `type`: Result type (organic, paid, featured_snippet, knowledge_graph, etc.)
- `rank_group` and `rank_absolute`: Position information
- `url`, `title`, `description`: Content details

### Backlink Analysis

**Endpoint**: `POST /backlinks/backlinks/live`

Analyze backlink profiles for domains.

**Key Parameters**:
- `target` (string, required): Domain or URL to analyze
- `limit` (integer): Number of backlinks to return
- `filters` (array): Filter conditions (dofollow, nofollow, etc.)
- `order_by` (array): Sort order

**Response Data**:
- `backlinks`: Array of backlink objects
- `domain_from`, `url_from`: Source of backlink
- `domain_to`, `url_to`: Target of backlink
- `rank`: Domain rank/authority
- `dofollow`: Follow status

### Domain Analytics

**Endpoint**: `POST /keywords_data/{search_engine}/keywords_for_site/live`

Find keywords that a competitor domain ranks for.

**Key Parameters**:
- `target` (string, required): Domain to analyze
- `location_code` (integer): Geographic location
- `language_code` (string): Language
- `limit` (integer): Number of keywords to return
- `filters` (array): Filter by position, search volume, etc.

**Response Data**:
- `keyword`: Keyword the domain ranks for
- `location_code`, `language_code`: Query location/language
- `search_volume`: Monthly searches
- `competition`: Competition level
- `keyword_info.serp_info`: SERP position and URL

## Request Patterns

### POST Request Structure

All DataForSEO endpoints accept POST requests with JSON payloads:

```javascript
const payload = [{
  // First task
  keyword: "example keyword",
  location_code: 2840,
  language_code: "en"
}, {
  // Second task (batch processing)
  keyword: "another keyword",
  location_code: 2840,
  language_code: "en"
}];

const response = await fetch(endpoint, {
  method: 'POST',
  headers: headers,
  body: JSON.stringify(payload)
});
```

### Batch Processing

Submit multiple tasks in a single request to improve efficiency:

- Maximum tasks per request: 100 (varies by endpoint)
- Each task processes independently
- Results return in same order as requests
- Cost charged per task, not per request

### Response Format

Standard response structure:

```json
{
  "status_code": 20000,
  "status_message": "Ok.",
  "time": "0.1234 seconds",
  "cost": 0.0010,
  "tasks_count": 1,
  "tasks_error": 0,
  "tasks": [{
    "id": "task-id",
    "status_code": 20000,
    "status_message": "Ok.",
    "time": "0.1234 seconds",
    "cost": 0.0010,
    "result_count": 1,
    "path": ["v3", "keywords_data", "google", "search_volume", "live"],
    "data": { /* request data */ },
    "result": [{ /* result data */ }]
  }]
}
```

## Error Handling

### Status Codes

DataForSEO uses custom status codes:

- **20000**: Success
- **40000**: General error
- **40100**: Authentication failed
- **40101**: Insufficient balance
- **40300**: Rate limit exceeded
- **50000**: Internal server error

### Error Response Structure

```json
{
  "status_code": 40100,
  "status_message": "Authentication failed",
  "tasks": [{
    "status_code": 40100,
    "status_message": "Authentication failed"
  }]
}
```

### Retry Logic

Implement exponential backoff for retryable errors:

1. **Retry on**: 40300 (rate limit), 50000 (server error), network errors
2. **Don't retry**: 40100 (auth failed), 40101 (insufficient balance)
3. **Backoff pattern**: 1s, 2s, 4s (maximum 3 retries)
4. **Timeout**: 30 seconds per request

```javascript
async function retryRequest(fn, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const result = await fn();
      if (result.status_code === 20000) return result;

      if (result.status_code === 40300) {
        // Rate limit - wait and retry
        await sleep(Math.pow(2, attempt) * 1000);
        continue;
      }

      // Non-retryable error
      throw new Error(result.status_message);
    } catch (error) {
      if (attempt === maxRetries - 1) throw error;
      await sleep(Math.pow(2, attempt) * 1000);
    }
  }
}
```

## Rate Limiting and Cost Management

### Rate Limits

DataForSEO enforces rate limits:

- **Requests per second**: Varies by plan (typically 10-100/s)
- **Concurrent connections**: Limited per account
- **Daily limits**: May apply to specific endpoints

### Cost Tracking

Each response includes cost information:

```json
{
  "cost": 0.0010,
  "tasks": [{
    "cost": 0.0010
  }]
}
```

**Best practices**:
- Display costs to users when available
- Sum costs across batch tasks
- Log costs for tracking and budgeting
- Check account balance before large operations

### Response Caching

Cache API responses to minimize costs:

- **Cache duration**: 24 hours (configurable in settings)
- **Cache key**: Endpoint + parameters (location, language, keyword)
- **Cache invalidation**: Time-based expiration
- **Storage**: In-memory or file-based (JSON files)

```javascript
// Cache key example
const cacheKey = `${endpoint}_${JSON.stringify(params)}`;
const cached = cache.get(cacheKey);
if (cached && !isExpired(cached.timestamp)) {
  return cached.data;
}
```

## Best Practices

### Parameter Defaults

Use sensible defaults from settings configuration:

```yaml
default_search_engine: "google"
default_location_code: 2840  # USA
default_language: "en"
default_results_limit: 10
```

Apply defaults when users don't specify parameters, but always allow overrides.

### Data Validation

Validate parameters before making requests:

- **Keywords**: Non-empty strings, max length 80 characters
- **Location codes**: Valid integers from DataForSEO locations list
- **Language codes**: Valid ISO 639-1 codes
- **Search engines**: Supported engines (google, bing, yahoo, etc.)

### Response Processing

Extract relevant data from nested response structure:

```javascript
function extractResults(response) {
  if (response.status_code !== 20000) {
    throw new Error(response.status_message);
  }

  const task = response.tasks[0];
  if (task.status_code !== 20000) {
    throw new Error(task.status_message);
  }

  return task.result;
}
```

### Output Formatting

Present data in user-friendly formats:

- **Terminal**: Formatted tables using CLI table libraries
- **JSON files**: Pretty-printed with indentation
- **Metadata**: Include timestamp, query parameters, cost

## Additional Resources

### Reference Files

For detailed endpoint specifications and advanced usage patterns, consult:

- **`references/api-endpoints.md`** - Complete endpoint reference with all parameters
- **`references/response-formats.md`** - Detailed response structure documentation
- **`references/error-codes.md`** - Comprehensive error code reference

### Example Files

Working code examples in `examples/`:

- **`examples/keyword-research.json`** - Sample keyword research request/response
- **`examples/serp-analysis.json`** - Sample SERP analysis request/response
- **`examples/backlinks.json`** - Sample backlink analysis request/response

### DataForSEO Resources

Official documentation and tools:

- **API Documentation**: https://docs.dataforseo.com/v3/
- **Location Codes**: https://docs.dataforseo.com/v3/appendix/locations/
- **Language Codes**: https://docs.dataforseo.com/v3/appendix/languages/
- **API Dashboard**: https://app.dataforseo.com/

## Integration with Plugin Components

### MCP Server Usage

The dataforseo MCP server provides tools that wrap these API patterns:

- `research_keywords`: Keyword research with search volume data
- `analyze_serp`: SERP analysis for queries
- `get_backlinks`: Backlink profile analysis
- `competitor_keywords`: Domain keyword analysis

MCP tools handle authentication, caching, error handling, and retries automatically.

### Command Integration

Commands should use MCP tools rather than calling the API directly:

```markdown
Use the `research_keywords` MCP tool to fetch keyword data.
Format and display results to the user.
Save output to JSON file in configured output directory.
```

### Agent Integration

Agents leverage MCP tools for data gathering and analysis:

```markdown
When analyzing content for SEO, use the `research_keywords` tool to check:
- Search volume for target keywords
- Competition levels
- Related keyword opportunities
```

Use this skill to understand DataForSEO API patterns, implement robust integrations, and build reliable SEO research features.
