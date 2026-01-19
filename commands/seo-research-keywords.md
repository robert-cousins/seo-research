---
description: Research keywords with search volume, competition, CPC, and trend data
argument-hint: "<keyword or phrase>"
allowed-tools: Read, Write
---

# Research Keywords Command

Perform comprehensive keyword research using the DataForSEO API.

## Instructions

### Step 1: Parse Arguments

Extract the keyword(s) from the command arguments:
- Single keyword: `/seo:research-keywords "best seo tools"`
- Multiple keywords (comma-separated): `/seo:research-keywords "seo tools, keyword research, backlink analysis"`

If no argument provided, ask user for keyword(s) to research.

### Step 2: Load Settings

Read configuration from `.claude/seo-research.local.md`:
- Get default search engine, location, language
- Get output directory path
- Check for specific profile if user requested (e.g., `--profile=production`)

If settings file doesn't exist, prompt user to run `/seo:setup` first.

### Step 3: Call MCP Tool

Use the `dataforseo_research_keywords` MCP tool with parameters:
```javascript
{
  keywords: ["keyword1", "keyword2", ...],
  location_code: [from settings or default 2840],
  language_code: [from settings or default "en"],
  search_engine: [from settings or default "google"]
}
```

The MCP tool handles:
- API authentication
- Request formatting
- Caching (24-hour default)
- Error handling and retries
- Response parsing

### Step 4: Format Results for Display

Present results in a formatted table with clear metrics explanation:

```
Keyword Research Results
========================

Metrics Reference
-----------------
• Volume: Monthly searches (higher = more traffic potential)
• Competition: Advertiser competition 0.0-1.0 (LOWER = EASIER to rank = BETTER opportunity)
• CPC: Cost-per-click in ads (higher = more commercial value, proves keyword converts to $$$)

Competition Scale (IMPORTANT - lower is better!):
  0.0-0.3 = LOW competition → 🔥 Excellent opportunity (easier to rank)
  0.3-0.7 = MEDIUM competition → ✓ Good opportunity (moderate difficulty)
  0.7-1.0 = HIGH competition → ⚠️ Challenging (harder to rank, needs authority)

Results
-------

Keyword: "best seo tools"
├─ Search Volume: 49,500/month
├─ Competition: 0.12 LOW → 🔥 Excellent opportunity!
├─ CPC: $12.45 (high commercial value)
├─ Trend: ↗ Growing (12-month avg: 47,100)
└─ Verdict: High volume + Low competition = Prime target

Keyword: "keyword research"
├─ Search Volume: 22,200/month
├─ Competition: 0.46 MEDIUM → ✓ Good opportunity
├─ CPC: $8.92 (good commercial value)
├─ Trend: → Stable (12-month avg: 21,800)
└─ Verdict: Worth targeting with quality content

Keyword: "backlink analysis"
├─ Search Volume: 3,600/month
├─ Competition: 0.82 HIGH → ⚠️ Challenging
├─ CPC: $6.78 (moderate commercial value)
├─ Trend: → Stable (12-month avg: 3,500)
└─ Verdict: Requires strong domain authority to rank

Summary
-------
Total Keywords Analyzed: 3
Average Search Volume: 25,100/month
Average CPC: $9.38
API Cost: $0.003

Results saved to: .claude/seo-data/keywords-[timestamp].json
```

Include:
- Metrics reference section explaining what each metric means
- Clear competition scale showing LOW = better opportunity
- Search volume with trend indicator (↗ growing, → stable, ↘ declining)
- Competition level with explicit opportunity rating (🔥/✓/⚠️)
- CPC in USD with commercial value interpretation
- Verdict line summarizing the opportunity for each keyword

### Step 5: Save Results to JSON

Save complete API response to output directory:

Filename format: `keywords-{sanitized-keyword}-{timestamp}.json`

Example: `.claude/seo-data/keywords-best-seo-tools-20240113-103045.json`

Include in JSON:
- Query parameters (keywords, location, language)
- Full API response data
- Timestamp
- API cost (if provided)

Use Write tool to create the JSON file.

### Step 6: Provide Insights and Recommendations

Based on the keyword data, provide strategic insights:

**High Opportunity Keywords** (Medium volume + Low/Medium competition):
- List keywords that appear achievable to rank for

**High Commercial Value** (High CPC):
- List keywords with strong commercial intent

**Long-Tail Opportunities**:
- Suggest related long-tail variations to research

**Next Steps**:
- Recommend SERP analysis for top candidates: `/seo:analyze-serp "keyword"`
- Suggest competitor analysis if relevant
- Recommend content strategy based on search intent

## Advanced Options

Support optional flags:
- `--profile=NAME`: Use specific credential profile from settings
- `--location=CODE`: Override default location code
- `--language=CODE`: Override default language code
- `--save-only`: Skip terminal output, only save to JSON

## Error Handling

Common errors:
- **No settings file**: Direct user to run `/seo:setup`
- **Invalid credentials**: Suggest re-running setup with correct credentials
- **API rate limit**: Wait and retry (handled by MCP tool)
- **No results**: Verify keyword spelling, try different variations

## Notes

- Results are cached for 24 hours to minimize API costs
- Multiple keywords in one request are more cost-effective than separate requests
- Monthly_searches array provides 12-month historical data for trend analysis
- CPC indicates commercial value even for organic search strategy
- Load the dataforseo-api skill for detailed API information if needed
