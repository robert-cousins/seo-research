# DataForSEO API v3 Endpoints Reference

Complete reference for core DataForSEO API v3 endpoints used in this plugin.

## Keyword Research Endpoints

### Search Volume

**Endpoint**: `POST /keywords_data/{search_engine}/search_volume/live`

**Supported Search Engines**: google, bing, yahoo, baidu, yandex, youtube

**Request Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `keywords` | array | Yes | Keywords to analyze (max 1000) |
| `location_code` | integer | No | Geographic location code |
| `location_name` | string | No | Location name (alternative to code) |
| `language_code` | string | No | ISO 639-1 language code |
| `language_name` | string | No | Language name (alternative to code) |
| `search_partners` | boolean | No | Include search partner data (Google only) |
| `date_from` | string | No | Start date for trends (YYYY-MM-DD) |
| `date_to` | string | No | End date for trends (YYYY-MM-DD) |

**Response Fields**:

- `keyword`: Keyword string
- `location_code`: Location queried
- `language_code`: Language queried
- `search_volume`: Monthly search volume
- `competition`: Competition level (0.0 to 1.0)
- `competition_level`: "LOW", "MEDIUM", "HIGH"
- `cpc`: Cost per click (USD)
- `monthly_searches`: Array of 12 monthly search volumes
- `search_volume_trend`: Percent change in search volume

**Cost**: $0.001 per keyword (varies by plan)

### Keywords for Site

**Endpoint**: `POST /keywords_data/{search_engine}/keywords_for_site/live`

Find keywords a domain ranks for.

**Request Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `target` | string | Yes | Domain or URL to analyze |
| `location_code` | integer | No | Geographic location |
| `language_code` | string | No | Language |
| `limit` | integer | No | Max results (default: 100, max: 10000) |
| `offset` | integer | No | Results offset for pagination |
| `filters` | array | No | Filter conditions |
| `order_by` | array | No | Sort order |
| `include_serp_info` | boolean | No | Include SERP position data |

**Filter Examples**:

```json
{
  "filters": [
    ["search_volume", ">", 1000],
    "and",
    ["keyword_info.serp_info.se_results_count", ">", 10000]
  ]
}
```

**Response Fields**:

- `keyword`: Keyword string
- `location_code`, `language_code`: Query parameters
- `search_volume`: Monthly searches
- `competition`: Competition level
- `cpc`: Cost per click
- `keyword_info.serp_info`: SERP position and ranking URL

**Cost**: $0.01 per task

## SERP Analysis Endpoints

### SERP Live Advanced

**Endpoint**: `POST /serp/{search_engine}/live/advanced`

Real-time SERP data with full result details.

**Supported Search Engines**: google, bing, yahoo, baidu, yandex, youtube, amazon, and more

**Request Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `keyword` | string | Yes | Search query |
| `location_code` | integer | No | Geographic location |
| `language_code` | string | No | Language |
| `device` | string | No | "desktop" or "mobile" |
| `os` | string | No | Operating system |
| `depth` | integer | No | Number of results (max: 700) |
| `max_crawl_pages` | integer | No | Max pages to crawl |
| `calculate_rectangles` | boolean | No | Include element positioning data |

**Response Fields**:

Each SERP item includes:
- `type`: Result type (organic, paid, featured_snippet, knowledge_graph, etc.)
- `rank_group`: Position within result group
- `rank_absolute`: Absolute position on page
- `domain`: Domain name
- `title`: Result title
- `description`: Result description
- `url`: Result URL
- `breadcrumb`: URL breadcrumb
- `is_image`: Has image
- `is_video`: Has video
- `rating`: Rating information (if available)

**Featured Snippet Types**:
- `featured_snippet`: Standard featured snippet
- `knowledge_graph`: Knowledge panel
- `local_pack`: Map pack results
- `people_also_ask`: Related questions
- `related_searches`: Related search terms

**Cost**: $0.003 - $0.015 per task (varies by search engine and depth)

### SERP Task POST

**Endpoint**: `POST /serp/{search_engine}/task_post`

Submit SERP analysis task for asynchronous processing (lower cost, delayed results).

Same parameters as SERP Live Advanced, but results retrieved later via task_get endpoint.

**Cost**: 30-50% cheaper than live endpoints

## Backlink Endpoints

### Backlinks Live

**Endpoint**: `POST /backlinks/backlinks/live`

Real-time backlink data for domains or URLs.

**Request Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `target` | string | Yes | Domain or URL to analyze |
| `mode` | string | No | "as_is", "one_per_domain", "one_per_anchor" |
| `limit` | integer | No | Max results (default: 100) |
| `offset` | integer | No | Results offset |
| `filters` | array | No | Filter conditions |
| `order_by` | array | No | Sort order |
| `backlinks_status_type` | string | No | "live", "lost", "all" |
| `include_subdomains` | boolean | No | Include subdomain backlinks |

**Filter Examples**:

```json
{
  "filters": [
    ["dofollow", "=", true],
    "and",
    ["domain_from_rank", ">", 50]
  ]
}
```

**Response Fields**:

- `type`: "backlink"
- `domain_from`, `url_from`: Source domain/URL
- `domain_to`, `url_to`: Target domain/URL
- `rank`: Source domain rank
- `page_from_rank`: Source page rank
- `domain_from_platform_type`: Platform type
- `anchor`: Anchor text
- `text_pre`, `text_post`: Surrounding text
- `first_seen`, `last_seen`: Discovery timestamps
- `dofollow`: Follow status (true/false)

**Cost**: $0.01 per task

### Domain Pages

**Endpoint**: `POST /backlinks/domain_pages/live`

Analyze pages within a domain that have backlinks.

**Request Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `target` | string | Yes | Domain to analyze |
| `limit` | integer | No | Max results |
| `filters` | array | No | Filter conditions |
| `order_by` | array | No | Sort order |

**Response Fields**:

- `page_url`: Page URL
- `backlinks`: Number of backlinks to page
- `domains_referring`: Number of referring domains
- `rank`: Page rank
- `first_seen`, `last_seen`: Timestamps

**Cost**: $0.005 per task

### Summary

**Endpoint**: `POST /backlinks/summary/live`

High-level backlink profile summary.

**Request Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `target` | string | Yes | Domain to analyze |

**Response Fields**:

- `rank`: Domain rank
- `backlinks`: Total backlinks
- `domains_referring`: Referring domains count
- `first_seen`, `last_seen`: Timestamps
- `broken_backlinks`: Count of broken backlinks
- `broken_pages`: Count of broken pages

**Cost**: $0.001 per task

## Appendix Endpoints

### User Data

**Endpoint**: `GET /appendix/user_data`

Retrieve account information and balance.

**Response Fields**:

- `login`: Account login
- `balance`: Account balance (USD)
- `total_spent`: Total amount spent
- `rate_limit`: Rate limit info

**Cost**: Free

### Locations

**Endpoint**: `GET /keywords_data/{search_engine}/locations`

Retrieve available location codes.

**Response Fields**:

- `location_code`: Numeric code
- `location_name`: Location name
- `location_code_parent`: Parent location code
- `country_iso_code`: ISO country code

**Cost**: Free

### Languages

**Endpoint**: `GET /keywords_data/{search_engine}/languages`

Retrieve available language codes.

**Response Fields**:

- `language_name`: Language name
- `language_code`: ISO 639-1 code

**Cost**: Free

## Rate Limits and Quotas

### Standard Plan Limits

- **Requests per second**: 10
- **Concurrent connections**: 5
- **Daily requests**: Unlimited (pay per request)

### Enterprise Plan Limits

- **Requests per second**: 100+
- **Concurrent connections**: 50+
- **Volume discounts**: Available

### Best Practices

1. **Batch requests**: Combine multiple tasks in single request
2. **Cache responses**: Store results for 24 hours
3. **Use task_post**: For non-urgent queries (30-50% cost savings)
4. **Filter results**: Request only needed data
5. **Monitor costs**: Track spending with cost field in responses

## Common Parameters

### Location Codes

Most common location codes:

- 2840: United States
- 2826: United Kingdom
- 2124: United States
- 2036: Australia
- 2276: Germany
- 2250: France
- 2724: Spain
- 2356: India
- 2392: Japan

Full list: https://docs.dataforseo.com/v3/appendix/locations/

### Language Codes

Common ISO 639-1 codes:

- en: English
- es: Spanish
- fr: French
- de: German
- it: Italian
- pt: Portuguese
- ru: Russian
- zh: Chinese
- ja: Japanese
- ar: Arabic

Full list: https://docs.dataforseo.com/v3/appendix/languages/

### Search Engines

Supported search engines by endpoint:

- **Keywords Data**: google, bing, yahoo, baidu, yandex, youtube
- **SERP**: google, bing, yahoo, baidu, yandex, youtube, amazon, naver, duckduckgo
- **Backlinks**: All domains (search engine agnostic)

## Error Responses

All endpoints may return error responses. See `error-codes.md` for details.

## Version Information

This reference is for DataForSEO API v3. For the latest updates, consult:

https://docs.dataforseo.com/v3/
