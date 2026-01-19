---
description: Analyze backlink profile for domains or URLs
argument-hint: "<domain or URL>"
allowed-tools: Read, Write
---

# Backlinks Analysis Command

Analyze backlink profiles to understand link building opportunities, domain authority, and competitive link strategies.

## Instructions

### Step 1: Parse Arguments

Extract the target domain or URL:
- Domain: `/seo:backlinks "ahrefs.com"`
- URL: `/seo:backlinks "https://ahrefs.com/blog/seo-tools"`

If no argument provided, ask user for domain or URL to analyze.

Validate input:
- Remove protocol if present (https://)
- Accept both domain and full URL formats

### Step 2: Load Settings

Read configuration from `.claude/seo-research.local.md`:
- Get default filters and limits
- Get output directory path
- Check for profile override

If settings file doesn't exist, prompt user to run `/seo:setup` first.

### Step 3: Call MCP Tool

Use the `dataforseo_get_backlinks` MCP tool:
```javascript
{
  target: "domain.com",
  mode: "one_per_domain", // One backlink per referring domain
  limit: 50,
  backlinks_status_type: "live",
  filters: [
    ["dofollow", "=", true],
    "and",
    ["domain_from_rank", ">", 10]
  ],
  order_by: ["rank,desc"]
}
```

### Step 4: Format Backlink Analysis

Present comprehensive backlink report:

```
Backlink Analysis: ahrefs.com
==============================

Backlink Profile Summary
------------------------
Total Backlinks: 842,156
Referring Domains: 12,543
Top 50 High-Quality Backlinks Analyzed

Domain Authority Distribution
------------------------------
Very High (Rank > 5000): 12 backlinks
High (Rank 1000-5000): 23 backlinks
Medium (Rank 100-1000): 11 backlinks
Low (Rank < 100): 4 backlinks

Follow Status
-------------
Dofollow: 50 (100%)
Nofollow: 0 (0%)

Top Referring Domains
---------------------

#1 - techcrunch.com (Rank: 8934)
├─ Source URL: https://techcrunch.com/2023/11/15/seo-tools-comparison/
├─ Target URL: https://ahrefs.com/
├─ Anchor Text: "Ahrefs SEO toolkit"
├─ Context: "Popular options include [Ahrefs SEO toolkit] which offers comprehensive backlink analysis"
├─ Link Type: Dofollow ✓
├─ First Seen: 2023-11-16
├─ Last Verified: 2024-01-13
├─ Page External Links: 47
└─ Status: Active ✓

#2 - searchenginejournal.com (Rank: 7821)
├─ Source URL: https://www.searchenginejournal.com/seo-tools-guide/
├─ Target URL: https://ahrefs.com/blog/
├─ Anchor Text: "Ahrefs blog"
├─ Context: "For more SEO insights, check out the [Ahrefs blog] with detailed tutorials"
├─ Link Type: Dofollow ✓
├─ First Seen: 2023-08-22
└─ Status: Active ✓

[Continue for top 20...]

Anchor Text Distribution
-------------------------
Brand anchors (60%): "Ahrefs", "Ahrefs.com"
Topic anchors (25%): "SEO tools", "backlink analysis tool"
Generic anchors (10%): "here", "this tool", "check out"
URL anchors (5%): "https://ahrefs.com"

Link Context Analysis
---------------------
Common Context Themes:
  • SEO tool comparisons and reviews (42%)
  • Backlink analysis tutorials (28%)
  • Marketing tool roundups (18%)
  • Industry news and updates (12%)

Content Types Linking
---------------------
Blog Posts: 78%
Resource Pages: 12%
Tool Directories: 8%
News Articles: 2%

Geographic Distribution
-----------------------
United States: 62%
United Kingdom: 18%
Canada: 8%
Other: 12%

Link Building Opportunities
----------------------------

Based on this backlink profile:

✓ Target similar publications
  • Marketing/SEO industry blogs
  • Tool comparison websites
  • Resource page opportunities

✓ Replicate successful content types
  • Comprehensive tool guides
  • Educational tutorials
  • Industry insights and data

✓ Leverage high-value anchor texts
  • Brand name + descriptor (e.g., "Ahrefs SEO toolkit")
  • Topical relevance (e.g., "backlink analysis tool")
  • Avoid over-optimization

✓ Pursue similar referring domains
  • Marketing publications (TechCrunch, Search Engine Journal)
  • Industry-specific blogs
  • Educational resource sites

API Cost: $0.01
Results saved to: .claude/seo-data/backlinks-ahrefs-com-20240113-104532.json
```

### Step 5: Competitive Insights

Provide strategic analysis:

**Link Quality Assessment**:
- Average referring domain rank
- Percentage of high-authority links
- Dofollow vs. nofollow ratio
- Link diversity (many domains vs. few domains)

**Red Flags** (if detected):
- High percentage of low-quality links
- Suspicious anchor text patterns
- Links from unrelated niches
- Recent link velocity spikes (possible spam)

**Benchmarking** (if comparing to competitor):
- Total backlinks comparison
- Referring domain comparison
- Average link quality comparison
- Link growth trends

### Step 6: Save Results to JSON

Save complete backlink data:

Filename: `backlinks-{sanitized-domain}-{timestamp}.json`

Include:
- All backlink records with metadata
- Summary statistics
- Filter and query parameters
- Timestamp and API cost

### Step 7: Next Steps Recommendations

Based on backlink analysis, suggest:

```
Recommended Actions:

1. Analyze competitor backlinks:
   /seo:backlinks "[top-competitor-domain]"

2. Research referring domains' keyword rankings:
   /seo:competitor-keywords "techcrunch.com"

3. Content strategy:
   - Create linkable assets similar to top-linked pages
   - Develop comprehensive guides that attract natural links
   - Pursue guest posting on similar publications

4. Outreach targets:
   - Focus on domains ranking 1000+ for quality
   - Target sites linking to 2+ competitors
   - Pursue relevant resource pages and tool directories
```

## Advanced Options

Support optional flags:
- `--mode=all`: Get all backlinks (not one per domain)
- `--limit=N`: Change number of backlinks (default 50, max 1000)
- `--lost`: Analyze lost backlinks instead of active
- `--nofollow`: Include nofollow links in analysis
- `--min-rank=N`: Minimum domain rank threshold

## Filters

Apply filters to focus analysis:

**Quality Filters**:
```bash
--dofollow-only         # Only dofollow links
--min-rank=1000         # Minimum domain rank
--exclude-low-quality   # Exclude spam scores > 50
```

**Content Filters**:
```bash
--blog-posts-only       # Only from blog platforms
--exclude-directories   # Exclude link directories
--editorial-only        # Exclude footer/sidebar links
```

## Error Handling

Common issues:
- **No backlinks found**: Domain may be new or have low authority
- **Target not found**: Verify domain spelling
- **Rate limit**: Automatic retry with backoff
- **Invalid domain**: Check domain format (exclude protocol)

## Notes

- Mode "one_per_domain" provides cleaner overview by showing best link from each domain
- Focus on link quality (domain rank) over quantity
- Natural anchor text distribution is key (avoid over-optimization)
- Link context matters more than just anchor text
- Recent backlinks are more valuable than old ones
- Monitor link status (active vs. lost) over time
- Load dataforseo-api skill for detailed backlink API parameters
