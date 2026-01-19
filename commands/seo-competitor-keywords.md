---
description: Research keywords that competitor domains rank for
argument-hint: "<competitor domain>"
allowed-tools: Read, Write
---

# Competitor Keywords Research Command

Discover keywords that competitor domains rank for to identify content gaps and opportunities.

## Instructions

### Step 1: Parse Arguments

Extract the competitor domain:
- Domain: `/seo:competitor-keywords "semrush.com"`

If no argument provided, ask user for competitor domain to analyze.

Validate input:
- Remove protocol if present (https://)
- Accept domain format only (not full URLs)

### Step 2: Load Settings

Read configuration from `.claude/seo-research.local.md`:
- Get default location, language, search engine
- Get output directory path
- Check for profile override

If settings file doesn't exist, prompt user to run `/seo:setup` first.

### Step 3: Call MCP Tool

Use the `dataforseo_competitor_keywords` MCP tool:
```javascript
{
  target: "competitor.com",
  location_code: [from settings],
  language_code: [from settings],
  search_engine: [from settings, default "google"],
  limit: 100,
  filters: [
    ["search_volume", ">", 100],
    "and",
    ["keyword_info.serp_info.se_results_count", ">", 1000]
  ],
  order_by: ["search_volume,desc"],
  include_serp_info: true
}
```

### Step 4: Format Competitor Analysis

Present comprehensive keyword analysis:

```
Competitor Keyword Analysis: semrush.com
=========================================

Domain Overview
---------------
Total Ranking Keywords: 547,239
Keywords Analyzed: Top 100 by Search Volume
Location: United States (2840)
Language: English

Top Ranking Keywords
--------------------

#1 - "semrush" (Position: 1)
├─ Search Volume: 368,000/month
├─ Competition: HIGH (0.94)
├─ CPC: $18.42
├─ Ranking URL: https://www.semrush.com/
├─ Intent: Navigational (Brand)
└─ Opportunity: Brand keyword (skip)

#2 - "seo" (Position: 4)
├─ Search Volume: 823,000/month
├─ Competition: VERY HIGH (0.95)
├─ CPC: $8.23
├─ Ranking URL: https://www.semrush.com/blog/what-is-seo/
├─ Intent: Informational
├─ Difficulty: Very High
└─ Opportunity: ⚠ Requires strong authority

#3 - "keyword research" (Position: 3)
├─ Search Volume: 22,200/month
├─ Competition: HIGH (0.76)
├─ CPC: $8.92
├─ Ranking URL: https://www.semrush.com/blog/keyword-research/
├─ Intent: Informational
├─ Difficulty: High
└─ Opportunity: ✓ Consider if you have authority

#4 - "backlink checker" (Position: 2)
├─ Search Volume: 18,100/month
├─ Competition: MEDIUM (0.58)
├─ CPC: $12.34
├─ Ranking URL: https://www.semrush.com/analytics/backlinks/
├─ Intent: Commercial Investigation
├─ Difficulty: Medium
└─ Opportunity: ✓✓ Good opportunity!

#5 - "google keyword planner" (Position: 5)
├─ Search Volume: 74,000/month
├─ Competition: MEDIUM (0.62)
├─ CPC: $7.56
├─ Ranking URL: https://www.semrush.com/blog/google-keyword-planner/
├─ Intent: Informational
├─ Difficulty: Medium
└─ Opportunity: ✓✓ Tutorial/guide opportunity

[Continue for top 20-30 most relevant...]

Keyword Categories
------------------

Brand Keywords (Skip):
  • semrush (368,000/mo)
  • semrush pricing (12,100/mo)
  • semrush login (8,100/mo)

High-Volume Informational:
  • seo (823,000/mo) - Position 4
  • digital marketing (301,000/mo) - Position 7
  • google keyword planner (74,000/mo) - Position 5

Commercial Investigation:
  • best seo tools (49,500/mo) - Position 3
  • backlink checker (18,100/mo) - Position 2
  • seo tools (49,500/mo) - Position 4

Long-Tail Opportunities:
  • how to check backlinks (5,400/mo) - Position 2
  • keyword research for seo (3,600/mo) - Position 3
  • seo competitor analysis (2,900/mo) - Position 1

Search Intent Distribution
---------------------------
Informational: 58%
Commercial Investigation: 28%
Transactional: 9%
Navigational (Brand): 5%

Position Distribution
---------------------
Top 3 Positions: 42 keywords
Positions 4-10: 38 keywords
Positions 11-20: 15 keywords
Positions 21-50: 5 keywords

Metrics Reference
-----------------
• Volume: Monthly searches (higher = more traffic potential)
• Competition: Advertiser competition 0.0-1.0 (lower = easier to rank)
• CPC: Cost-per-click in Google Ads (higher = more commercial value)
• Opportunity Rating: Combines volume + low competition + commercial value

Competition Scale:
  0.0-0.3 = Low (few advertisers) → Easier to rank → 🔥 Better opportunity
  0.3-0.7 = Medium → Moderate difficulty
  0.7-1.0 = High (many advertisers) → Harder to rank → ⚠️ Challenging

Opportunity Analysis
--------------------

🔥 Excellent Opportunity (Good volume + Low competition):
  1. backlink checker (18,100/mo, Comp: 0.18 LOW) → Easy to rank!
  2. keyword research tool (8,900/mo, Comp: 0.22 LOW) → Easy to rank!
  3. seo audit (12,400/mo, Comp: 0.31 LOW-MED) → Achievable

✓ Good Opportunity (Good volume + Medium competition):
  1. best seo tools (49,500/mo, Comp: 0.52 MED) → Worth targeting
  2. keyword research (22,200/mo, Comp: 0.46 MED) → Worth targeting
  3. competitor analysis (9,200/mo, Comp: 0.58 MED) → Worth targeting

⚠️ Challenging (High competition - requires strong domain authority):
  1. seo (823,000/mo, Comp: 0.95 HIGH) → Very difficult
  2. digital marketing (301,000/mo, Comp: 0.92 HIGH) → Very difficult

Content Gap Analysis
--------------------

Topics Competitor Ranks Well For:
  • SEO tools and comparisons
  • Keyword research methodologies
  • Backlink analysis guides
  • Digital marketing fundamentals
  • SEO audit processes

Potential Content Ideas:
  1. "Complete Backlink Checker Guide 2024" (target: backlink checker)
  2. "How to Use Keyword Research Tools Effectively" (target: keyword research tool)
  3. "SEO Audit Checklist: 50-Point Guide" (target: seo audit)
  4. "Best Free vs Paid SEO Tools Comparison" (target: best seo tools)

API Cost: $0.01
Results saved to: .claude/seo-data/competitor-semrush-com-20240113-105821.json
```

### Step 5: Opportunity Prioritization

Score and prioritize keywords using the methodology from seo-methodology skill:

**Filtering Criteria**:
1. Exclude brand keywords (containing competitor brand name)
2. Filter by minimum search volume (e.g., >500/month)
3. Filter by maximum competition level (based on your authority)
4. Focus on positions 1-20 (where competitor has traction)

**Priority Scoring**:
- Volume tier (1-10)
- Competition level (inverted, 1-10)
- Commercial intent (1-10)
- Position strength (higher = more opportunity, 1-10)
- Calculate weighted priority score

Present top 20 opportunities sorted by priority score.

### Step 6: Content Strategy Recommendations

Based on competitor keyword analysis:

```
Content Strategy Recommendations
=================================

1. Quick Wins (Low competition, decent volume):
   • Create comprehensive guides for these keywords
   • Target keywords where competitor ranks 5-10
   • Focus on better user experience and depth

2. Competitive Content (Challenge existing rankings):
   • Identify keywords where competitor ranks 1-3
   • Create superior "10x content"
   • Add unique data, examples, or tools

3. Topic Clusters:
   Hub Page: "SEO Tools Complete Guide"
   Spoke Pages:
     • "Best Free SEO Tools 2024"
     • "Keyword Research Tools Comparison"
     • "Backlink Analysis Tools Review"
     • "SEO Audit Tools Guide"

4. Content Gaps (Topics they don't cover well):
   • Keywords with lower positions (11-20)
   • Related keywords they're not ranking for
   • Different angles on same topics

Next Steps:
-----------
1. SERP analysis for top opportunities:
   /seo:analyze-serp "backlink checker"

2. Keyword research for variations:
   /seo:research-keywords "backlink checker, free backlink checker, backlink analysis tool"

3. Analyze their backlink strategy:
   /seo:backlinks "semrush.com"

4. Compare multiple competitors to find unique gaps
```

### Step 7: Save Results to JSON

Save complete keyword data:

Filename: `competitor-{sanitized-domain}-{timestamp}.json`

Include:
- All keyword records with positions and metrics
- Filtered opportunity keywords
- Category breakdowns
- Query parameters
- Timestamp and cost

## Advanced Options

Support optional flags:
- `--limit=N`: Number of keywords to analyze (default 100, max 10000)
- `--min-volume=N`: Minimum search volume filter
- `--max-competition=N`: Maximum competition threshold
- `--positions=N`: Only keywords ranking in top N positions
- `--exclude-brand`: Automatically exclude brand keywords
- `--export-csv`: Also save as CSV for spreadsheet analysis

## Filters for Focused Analysis

**Volume-Based**:
```bash
--high-volume      # Only keywords >10,000/mo
--medium-volume    # Keywords 1,000-10,000/mo
--long-tail        # Keywords <1,000/mo
```

**Position-Based**:
```bash
--top-10           # Only keywords in positions 1-10
--page-one         # Positions 1-10
--page-two         # Positions 11-20
```

**Intent-Based**:
```bash
--commercial-only  # High CPC keywords only
--informational    # Low CPC, informational keywords
```

## Comparative Analysis

Compare multiple competitors:

```bash
/seo:competitor-keywords "semrush.com,ahrefs.com,moz.com" --compare
```

Output shows:
- Keywords all competitors rank for
- Keywords only some rank for (gaps)
- Unique opportunities each competitor owns
- Overlap analysis

## Error Handling

Common issues:
- **No keywords found**: Domain may be new or have low rankings
- **Domain not found**: Verify domain spelling and format
- **Too many results**: Use filters to narrow analysis
- **Rate limit**: Automatic retry handled by MCP tool

## Notes

- Focus on keywords where competitor ranks well (positions 1-20)
- Exclude pure brand keywords (containing their brand name)
- Look for patterns in content types that rank (guides, comparisons, tools)
- Consider both what they rank for AND how well (position matters)
- Analyze multiple competitors to find unique gaps
- Combine with SERP analysis to understand why they rank
- Load seo-methodology skill for strategic keyword prioritization framework
- Results cached for 24 hours to minimize API costs
