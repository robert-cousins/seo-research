# DataForSEO API v3 Response Formats

Complete reference for response structures from DataForSEO API v3 endpoints.

## Standard Response Envelope

All DataForSEO API responses follow this structure:

```json
{
  "version": "0.1.20220819",
  "status_code": 20000,
  "status_message": "Ok.",
  "time": "0.1234 sec.",
  "cost": 0.0010,
  "tasks_count": 1,
  "tasks_error": 0,
  "tasks": [{
    "id": "unique-task-id",
    "status_code": 20000,
    "status_message": "Ok.",
    "time": "0.1089 sec.",
    "cost": 0.0010,
    "result_count": 1,
    "path": ["v3", "endpoint", "path"],
    "data": { /* request parameters */ },
    "result": [ /* results array */ ]
  }]
}
```

### Top-Level Fields

| Field | Type | Description |
|-------|------|-------------|
| `version` | string | API version |
| `status_code` | integer | Request status code (20000 = success) |
| `status_message` | string | Human-readable status |
| `time` | string | Total request processing time |
| `cost` | float | Total cost in USD |
| `tasks_count` | integer | Number of tasks in request |
| `tasks_error` | integer | Number of failed tasks |
| `tasks` | array | Array of task results |

### Task Object Fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique task identifier |
| `status_code` | integer | Task-specific status code |
| `status_message` | string | Task-specific status message |
| `time` | string | Task processing time |
| `cost` | float | Task cost in USD |
| `result_count` | integer | Number of results returned |
| `path` | array | API endpoint path components |
| `data` | object | Original request parameters |
| `result` | array | Task results |

## Keyword Research Response Format

### Search Volume Response

```json
{
  "keyword": "seo tools",
  "location_code": 2840,
  "language_code": "en",
  "search_partners": false,
  "competition": 0.89,
  "competition_level": "HIGH",
  "cpc": 12.45,
  "search_volume": 49500,
  "low_top_of_page_bid": 8.32,
  "high_top_of_page_bid": 18.76,
  "categories": [10182],
  "monthly_searches": [{
    "year": 2024,
    "month": 1,
    "search_volume": 49500
  }, {
    "year": 2023,
    "month": 12,
    "search_volume": 45400
  }]
}
```

### Keyword Research Fields

| Field | Type | Description |
|-------|------|-------------|
| `keyword` | string | The keyword |
| `location_code` | integer | Geographic location |
| `language_code` | string | Language code |
| `search_partners` | boolean | Include search partners data |
| `competition` | float | 0.0 (low) to 1.0 (high) |
| `competition_level` | string | "LOW", "MEDIUM", "HIGH" |
| `cpc` | float | Cost per click (USD) |
| `search_volume` | integer | Monthly searches |
| `low_top_of_page_bid` | float | Min bid for top position |
| `high_top_of_page_bid` | float | Max bid for top position |
| `categories` | array | Category IDs |
| `monthly_searches` | array | 12-month historical data |

## SERP Analysis Response Format

### SERP Result Object

```json
{
  "keyword": "best seo tools 2024",
  "type": "serp",
  "se_domain": "google.com",
  "location_code": 2840,
  "language_code": "en",
  "check_url": "https://www.google.com/search?q=...",
  "datetime": "2024-01-13 10:30:45 +00:00",
  "spell": null,
  "refinement_chips": null,
  "item_types": ["organic", "people_also_ask", "related_searches"],
  "se_results_count": 145000000,
  "items_count": 13,
  "items": [ /* SERP items */ ]
}
```

### SERP Result Fields

| Field | Type | Description |
|-------|------|-------------|
| `keyword` | string | Search query |
| `type` | string | Always "serp" |
| `se_domain` | string | Search engine domain |
| `location_code` | integer | Location queried |
| `language_code` | string | Language queried |
| `check_url` | string | Full search URL |
| `datetime` | string | Analysis timestamp |
| `spell` | object/null | Spell correction if any |
| `refinement_chips` | array/null | Search refinements |
| `item_types` | array | Types of SERP items present |
| `se_results_count` | integer | Total results found |
| `items_count` | integer | Items returned |
| `items` | array | SERP items |

### Organic Result Item

```json
{
  "type": "organic",
  "rank_group": 1,
  "rank_absolute": 1,
  "position": "left",
  "xpath": "/html[1]/body[1]...",
  "domain": "ahrefs.com",
  "title": "Best SEO Tools 2024...",
  "url": "https://ahrefs.com/blog/seo-tools/",
  "breadcrumb": "https://ahrefs.com › Blog › SEO",
  "is_image": false,
  "is_video": false,
  "is_featured_snippet": false,
  "is_malicious": false,
  "description": "Discover the best SEO tools...",
  "pre_snippet": null,
  "extended_snippet": null,
  "amp_version": false,
  "rating": {
    "rating_type": "Max5",
    "value": 4.8,
    "votes_count": 234,
    "rating_max": 5
  },
  "highlighted": ["best", "SEO tools", "2024"],
  "links": null,
  "about_this_result": null
}
```

### Organic Result Fields

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | "organic" |
| `rank_group` | integer | Position within group |
| `rank_absolute` | integer | Absolute position on page |
| `position` | string | "left" or "right" |
| `xpath` | string | DOM path |
| `domain` | string | Domain name |
| `title` | string | Result title |
| `url` | string | Result URL |
| `breadcrumb` | string | URL breadcrumb display |
| `is_image` | boolean | Has image |
| `is_video` | boolean | Has video |
| `is_featured_snippet` | boolean | Is featured snippet |
| `is_malicious` | boolean | Flagged as malicious |
| `description` | string | Result description |
| `rating` | object/null | Rating information |
| `highlighted` | array | Highlighted terms |

### People Also Ask Item

```json
{
  "type": "people_also_ask",
  "rank_group": 3,
  "rank_absolute": 3,
  "position": "left",
  "xpath": "/html[1]/body[1]...",
  "items": [{
    "type": "people_also_ask_element",
    "title": "What is the best free SEO tool?",
    "xpath": "/html[1]/body[1]...",
    "expanded_element": [{
      "type": "people_also_ask_expanded_element",
      "description": "Google Search Console is...",
      "url": "https://blog.hubspot.com/...",
      "domain": "blog.hubspot.com",
      "title": "10 Best Free SEO Tools"
    }]
  }]
}
```

### Related Searches Item

```json
{
  "type": "related_searches",
  "rank_group": 12,
  "rank_absolute": 12,
  "position": "left",
  "xpath": "/html[1]/body[1]...",
  "items": [{
    "type": "related_search_element",
    "title": "best free seo tools 2024",
    "url": "https://www.google.com/search?q=..."
  }]
}
```

## Backlink Analysis Response Format

### Backlinks Result Object

```json
{
  "target": "ahrefs.com",
  "total_count": 842156,
  "items_count": 5,
  "items": [ /* backlink items */ ]
}
```

### Backlink Item

```json
{
  "type": "backlink",
  "domain_from": "techcrunch.com",
  "url_from": "https://techcrunch.com/...",
  "url_from_https": true,
  "domain_to": "ahrefs.com",
  "url_to": "https://ahrefs.com/",
  "url_to_https": true,
  "tld_from": "com",
  "is_new": false,
  "is_lost": false,
  "backlink_spam_score": 1,
  "rank": 8934,
  "page_from_rank": 6721,
  "domain_from_rank": 8934,
  "domain_from_platform_type": ["cms", "blogs"],
  "domain_from_is_ip": false,
  "domain_from_ip": "104.18.32.7",
  "domain_from_country": "US",
  "page_from_external_links": 47,
  "page_from_internal_links": 23,
  "page_from_size": 87432,
  "page_from_encoding": "utf-8",
  "page_from_language": "en",
  "page_from_title": "Best SEO Tools...",
  "page_from_status_code": 200,
  "first_seen": "2023-11-16 08:23:12 +00:00",
  "prev_seen": "2024-01-10 14:12:45 +00:00",
  "last_seen": "2024-01-13 09:45:23 +00:00",
  "item_type": "anchor",
  "attributes": null,
  "dofollow": true,
  "original": false,
  "alt": null,
  "anchor": "Ahrefs SEO toolkit",
  "text_pre": "Popular options include ",
  "text_post": " which offers comprehensive...",
  "semantic_location": "text",
  "links_count": 1,
  "group_count": 1,
  "is_broken": false,
  "url_to_status_code": 200,
  "url_to_spam_score": 1,
  "url_to_redirect_target": null
}
```

### Backlink Fields

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | "backlink" |
| `domain_from` | string | Source domain |
| `url_from` | string | Source URL |
| `domain_to` | string | Target domain |
| `url_to` | string | Target URL |
| `rank` | integer | Domain rank score |
| `page_from_rank` | integer | Page rank score |
| `domain_from_rank` | integer | Referring domain rank |
| `domain_from_platform_type` | array | Platform types |
| `domain_from_country` | string | Country code |
| `first_seen` | string | First discovered |
| `last_seen` | string | Last verified |
| `dofollow` | boolean | Follow status |
| `anchor` | string | Anchor text |
| `text_pre` | string | Text before link |
| `text_post` | string | Text after link |
| `is_broken` | boolean | Link broken status |

## Competitor Keywords Response Format

### Keywords for Site Result

```json
{
  "keyword": "seo tools",
  "location_code": 2840,
  "language_code": "en",
  "search_volume": 49500,
  "competition": 0.89,
  "cpc": 12.45,
  "keyword_info": {
    "se_type": "google",
    "last_updated_time": "2024-01-13 10:00:00 +00:00",
    "serp_info": {
      "se_type": "google",
      "check_url": "https://www.google.com/search?q=...",
      "serp_item_types": ["organic"],
      "se_results_count": 145000000,
      "last_updated_time": "2024-01-13 09:30:00 +00:00",
      "previous_updated_time": "2024-01-12 09:30:00 +00:00"
    }
  }
}
```

### Competitor Keywords Fields

| Field | Type | Description |
|-------|------|-------------|
| `keyword` | string | Keyword |
| `location_code` | integer | Location |
| `language_code` | string | Language |
| `search_volume` | integer | Monthly searches |
| `competition` | float | Competition level |
| `cpc` | float | Cost per click |
| `keyword_info` | object | Detailed keyword info |
| `keyword_info.serp_info` | object | SERP position data |

## Common Field Types

### Rating Object

```json
{
  "rating_type": "Max5",
  "value": 4.8,
  "votes_count": 234,
  "rating_max": 5
}
```

### Monthly Searches Object

```json
{
  "year": 2024,
  "month": 1,
  "search_volume": 49500
}
```

### SERP Info Object

```json
{
  "se_type": "google",
  "check_url": "https://www.google.com/search?q=...",
  "serp_item_types": ["organic", "people_also_ask"],
  "se_results_count": 145000000,
  "last_updated_time": "2024-01-13 09:30:00 +00:00"
}
```

## Field Value Ranges

### Competition Levels

| Range | Level | Description |
|-------|-------|-------------|
| 0.0-0.3 | LOW | Easier to rank |
| 0.3-0.7 | MEDIUM | Moderate difficulty |
| 0.7-1.0 | HIGH | Very competitive |

### Domain Rank Scores

| Range | Authority | Description |
|-------|-----------|-------------|
| 0-100 | Very Low | New or low-quality domains |
| 100-1000 | Low | Niche sites, blogs |
| 1000-5000 | Medium | Established sites |
| 5000-10000 | High | Industry leaders |
| 10000+ | Very High | Major brands, publications |

### SERP Item Types

Common `type` values in SERP items:
- `organic` - Organic search results
- `paid` - Paid advertisements
- `featured_snippet` - Featured snippet/answer box
- `knowledge_graph` - Knowledge panel
- `local_pack` - Map pack results
- `people_also_ask` - Related questions
- `related_searches` - Related search suggestions
- `video` - Video carousel
- `image` - Image pack
- `news` - News results
- `shopping` - Shopping results

## Data Types Reference

| Field Type | JSON Type | Example | Notes |
|------------|-----------|---------|-------|
| String | `string` | `"example"` | Text values |
| Integer | `number` | `12345` | Whole numbers |
| Float | `number` | `12.45` | Decimal numbers |
| Boolean | `boolean` | `true`, `false` | True/false values |
| Array | `array` | `[1, 2, 3]` | Lists |
| Object | `object` | `{"key": "value"}` | Nested structures |
| Null | `null` | `null` | No value |
| DateTime | `string` | `"2024-01-13 10:30:45 +00:00"` | ISO format timestamp |

## Response Size Considerations

Typical response sizes:
- **Keyword Research** (10 keywords): ~5-10 KB
- **SERP Analysis** (10 results): ~20-50 KB
- **Backlinks** (50 links): ~30-100 KB
- **Competitor Keywords** (100 keywords): ~50-150 KB

**Storage recommendations:**
- Cache responses for 24 hours to minimize API costs
- Store in JSON format for easy parsing
- Compress large responses (>100 KB) if storing long-term

## Null vs Missing Fields

**Null fields**: Explicitly set to `null` (field exists but has no value)
```json
{
  "rating": null,
  "spell": null
}
```

**Missing fields**: Not included in response (field doesn't exist)
```json
{
  "title": "Example"
  // description field completely absent
}
```

**Handling best practice:**
- Check for field existence before accessing
- Provide sensible defaults for missing fields
- Treat `null` and missing fields differently when appropriate

Use this reference to parse and understand DataForSEO API responses correctly.
