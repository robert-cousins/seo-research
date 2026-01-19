---
description: Analyze search engine results pages (SERP) for target queries
argument-hint: "<search query>"
allowed-tools: Read, Write
---

# Analyze SERP Command

Analyze Search Engine Results Pages to understand competition, ranking opportunities, and SERP features.

## Instructions

### Step 1: Parse Arguments

Extract the search query from command arguments:
- Query: `/seo:analyze-serp "best seo tools 2024"`

If no argument provided, ask user for the search query to analyze.

### Step 2: Load Settings

Read configuration from `.claude/seo-research.local.md`:
- Get default search engine, location, language, depth
- Get output directory path
- Check for profile override

If settings file doesn't exist, prompt user to run `/seo:setup` first.

### Step 3: Call MCP Tool

Use the `dataforseo_analyze_serp` MCP tool:
```javascript
{
  keyword: "search query",
  location_code: [from settings],
  language_code: [from settings],
  search_engine: [from settings, default "google"],
  device: "desktop",
  depth: [from settings, default 10]
}
```

### Step 4: Format SERP Analysis

Present comprehensive SERP analysis:

```
SERP Analysis: "best seo tools 2024"
=====================================

Search Engine: Google
Location: United States (2840)
Total Results: 145,000,000
Results Analyzed: 10

SERP Features Detected
----------------------
✓ Featured Snippet (paragraph)
✓ People Also Ask (4 questions)
✓ Related Searches (8 queries)
○ Video Carousel
○ Local Pack
○ Knowledge Panel

Top Organic Results
-------------------

#1 - ahrefs.com
Title: Best SEO Tools 2024: Top Software for Search Optimization
URL: https://ahrefs.com/blog/seo-tools/
Domain Authority: High
Content Type: Blog Post / List Article
Word Count Estimate: ~3,500
Rating: ★★★★★ 4.8/5 (234 reviews)
Strengths:
  • Comprehensive list format
  • User ratings and reviews
  • Updated for 2024
Opportunities:
  • Could include more comparison tables
  • Limited tool-specific tutorials

#2 - semrush.com
Title: Top 15 SEO Tools You Need in 2024 | Semrush
URL: https://www.semrush.com/blog/seo-tools/
Domain Authority: High
Content Type: Blog Post / List Article
Word Count Estimate: ~2,800
Strengths:
  • Brand authority in SEO space
  • Detailed feature descriptions
Opportunities:
  • Less user feedback than #1
  • Could expand on use cases

#3 - People Also Ask
Questions:
  • "What is the best free SEO tool?"
  • "Is SEMrush better than Ahrefs?"
  • "How much does SEO software cost?"
  • "What SEO tools do professionals use?"

[Continue for remaining results...]

Content Analysis
----------------
Average Word Count: ~3,200 words
Common Format: List articles (10-15 tools)
Content Freshness: All top 5 updated in last 6 months
Multimedia: Heavy use of screenshots, comparison tables

Competition Assessment
----------------------
Ranking Difficulty Scale:
  1-3/10 = 🔥 Easy (low authority sites ranking, achievable for new sites)
  4-6/10 = ✓ Moderate (mix of authority levels, achievable with good content)
  7-10/10 = ⚠️ Difficult (high authority domains dominating, needs strong backlinks)

This Query:
Competition Level: HIGH
Ranking Difficulty: 8.5/10 → ⚠️ Difficult
Top Domains: Industry leaders (Ahrefs, SEMrush, Moz)
Authority Required: High (established SEO brand or strong backlink profile)

Featured Snippet Opportunity
-----------------------------
Current Holder: Position #1 (Ahrefs)
Format: Paragraph + List
Optimization Strategy:
  • Create concise definition paragraph (40-60 words)
  • Follow with bulleted list of top tools
  • Use <table> for comparison if applicable

Related Search Opportunities
----------------------------
  • best free seo tools 2024
  • seo tools comparison 2024
  • top seo software 2024
  • ahrefs vs semrush 2024

API Cost: $0.003
Results saved to: .claude/seo-data/serp-best-seo-tools-2024-20240113-103245.json
```

### Step 5: Competitive Content Gap Analysis

Analyze what's missing from top results:

**Content Opportunities**:
- Topics covered by all top results (must-have content)
- Topics covered by some results (differentiation opportunities)
- Topics missing entirely (unique angle opportunities)
- Multimedia gaps (video, interactive tools, calculators)

**Recommended Content Strategy**:
Based on SERP analysis, suggest:
- Target word count (match or exceed top 3 average)
- Content format (list, comparison, guide, etc.)
- Unique angles to pursue
- SERP features to target

### Step 6: Save Results to JSON

Save complete SERP data:

Filename: `serp-{sanitized-query}-{timestamp}.json`

Include:
- All organic results with full metadata
- SERP features detected
- People Also Ask questions
- Related searches
- Competitive analysis data
- Timestamp and query parameters

### Step 7: Strategic Recommendations

Provide actionable next steps:

**If Competition is LOW-MEDIUM**:
```
✓ Opportunity: This keyword appears achievable to rank for!

Recommended Actions:
1. Create comprehensive content targeting [word count] words
2. Target featured snippet with [format] structure
3. Answer all "People Also Ask" questions in content
4. Research backlinks: /seo:backlinks [top-ranking-domain]
```

**If Competition is HIGH**:
```
⚠ High Competition: Consider alternative strategies

Recommended Actions:
1. Target related long-tail variations (see Related Searches)
2. Build authority with easier keywords first
3. Analyze competitor backlink profiles for link building opportunities
4. Consider commercial angles less covered by current results
```

## Advanced Options

Support optional flags:
- `--device=mobile`: Analyze mobile SERP instead of desktop
- `--depth=N`: Analyze more than 10 results (max 100)
- `--location=CODE`: Override default location
- `--compare`: Compare multiple queries side-by-side

## Error Handling

Common issues:
- **No settings file**: Prompt to run `/seo:setup`
- **Query too broad**: Suggest more specific search query
- **No organic results**: Check if query returns special result type only
- **Rate limit**: Retry with backoff (handled by MCP tool)

## Notes

- SERP data is cached for 24 hours (SERPs change frequently, consider freshness)
- Desktop vs mobile SERPs can differ significantly
- Featured snippets and SERP features dramatically affect CTR
- Position 1 without featured snippet gets ~30% CTR; with snippet above, drops to ~15%
- Load seo-methodology skill for strategic keyword research guidance
