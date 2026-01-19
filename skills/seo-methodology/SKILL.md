---
name: seo-methodology
description: This skill should be used when the user asks about "keyword research", "seo strategy", "optimize keywords", "keyword analysis", "search intent", "keyword difficulty", "competition analysis", "content optimization", or when conducting SEO research and analysis.
---

# SEO Keyword Research Methodology

## Overview

Effective SEO keyword research combines quantitative metrics analysis with strategic thinking about user intent, competition, and content opportunities. This skill provides a balanced methodology for conducting keyword research, interpreting SEO metrics, and developing data-driven content strategies.

## Core SEO Metrics

### Search Volume

**Definition**: Average monthly searches for a keyword

**Interpretation**:
- **High volume (>10,000)**: Significant traffic potential, but often highly competitive
- **Medium volume (1,000-10,000)**: Sweet spot for many strategies—meaningful traffic with reasonable competition
- **Low volume (<1,000)**: Long-tail opportunities, often higher conversion rates despite lower traffic

**Strategic Considerations**:
- Don't chase volume alone—10,000 highly relevant visitors beat 100,000 unqualified ones
- Look for volume trends over time (growing vs. declining keywords)
- Consider seasonal variations in monthly_searches data
- Low-volume keywords in aggregate can drive substantial traffic

### Keyword Difficulty / Competition

**Metrics**:
- **Competition score** (0.0-1.0): Advertiser competition for paid search
- **Keyword difficulty** (0-100): Estimated difficulty to rank organically

**IMPORTANT: Lower competition = Better opportunity!**

This is often confusing: a "low" competition score means FEWER competitors, which means it's EASIER to rank - making it a BETTER opportunity.

**Interpretation**:
```
Competition Score → What It Means → Opportunity Rating
─────────────────────────────────────────────────────────
0.0-0.3 (LOW)    → Few advertisers    → 🔥 EXCELLENT (easier to rank!)
0.3-0.7 (MEDIUM) → Moderate competition → ✓ GOOD (achievable with effort)
0.7-1.0 (HIGH)   → Many advertisers   → ⚠️ CHALLENGING (needs authority)
```

**Strategic Considerations**:
- New sites: Target LOW competition keywords (0.0-0.3) → these are your best opportunities!
- Established sites: Mix of difficulties based on authority
- High competition often indicates commercial value, but harder to rank
- **Sweet spot**: Low competition + decent volume + good CPC = prime target

### Cost Per Click (CPC)

**Definition**: Average cost advertisers pay per click in paid search

**Interpretation**:
- **High CPC ($5+)**: Strong commercial intent, valuable traffic
- **Medium CPC ($1-$5)**: Moderate commercial value
- **Low CPC (<$1)**: Informational or low-value queries

**Strategic Considerations**:
- High CPC indicates keyword value to businesses
- Use CPC as proxy for conversion potential
- Commercial keywords justify more SEO investment
- Balance high-CPC targets with informational content

### Click-Through Rate (CTR) Factors

**Position Impact**:
- **Position 1**: ~30-40% CTR
- **Position 2-3**: ~15-20% CTR
- **Position 4-10**: ~5-10% CTR

**SERP Features Impact**:
- Featured snippets can steal clicks from position 1
- People Also Ask boxes reduce organic CTR
- Local packs dominate local queries
- Video/image carousels affect CTR

**Strategic Application**:
- Aim for position 1-3 for meaningful traffic
- Target featured snippet opportunities
- Understand SERP layout for each keyword

## Keyword Research Methodology

### Step 1: Seed Keyword Generation

Start with 3-5 core topics relevant to the business or content area.

**Sources**:
- Business offerings and services
- Customer pain points and questions
- Competitor content themes
- Industry terminology

**Example**: For an SEO tool business
- Seed keywords: "seo tools", "keyword research", "backlink analysis"

### Step 2: Keyword Expansion

Expand seed keywords using multiple methods:

**Research Methods**:
1. **Search Volume API**: Get related keywords and variations
2. **SERP Analysis**: Extract keywords from top-ranking pages
3. **Competitor Analysis**: Keywords competitors rank for
4. **Related Searches**: Google's related search suggestions
5. **People Also Ask**: Question-based keywords

**Output**: 50-200 keyword candidates per seed keyword

### Step 3: Metrics Analysis

Evaluate each keyword using DataForSEO metrics:

**Key Questions**:
- What's the search volume and trend?
- What's the competition level?
- What's the CPC (commercial value)?
- What's the search intent?

**Filtering Criteria**:
- Minimum search volume threshold (varies by strategy)
- Maximum competition threshold (based on site authority)
- Relevance to business goals
- Alignment with content capabilities

### Step 4: Search Intent Classification

Classify keywords by user intent:

**Intent Types**:

1. **Informational**: User seeks knowledge
   - Examples: "what is seo", "how to do keyword research"
   - Content: Guides, tutorials, blog posts
   - Funnel stage: Top of funnel (awareness)

2. **Navigational**: User seeks specific site/brand
   - Examples: "ahrefs login", "semrush pricing"
   - Content: Brand pages, product pages
   - Funnel stage: Bottom of funnel

3. **Commercial Investigation**: User researching purchases
   - Examples: "best seo tools", "ahrefs vs semrush"
   - Content: Comparisons, reviews, buying guides
   - Funnel stage: Middle of funnel (consideration)

4. **Transactional**: User ready to take action
   - Examples: "buy seo tool", "seo tool free trial"
   - Content: Product pages, pricing pages, CTAs
   - Funnel stage: Bottom of funnel (conversion)

**Intent Detection**:
- Analyze SERP results (what's currently ranking?)
- Look for intent modifiers ("how to", "best", "buy", "vs")
- Consider keyword context and variations

### Step 5: SERP Competitive Analysis

Analyze the Search Engine Results Page for target keywords:

**Analysis Points**:
1. **Domain Authority**: Who's ranking? (high-authority sites vs. niche sites)
2. **Content Type**: Blog posts, product pages, videos, tools?
3. **Content Depth**: Comprehensive guides vs. brief answers?
4. **SERP Features**: Featured snippets, PAA, local pack, images?
5. **Freshness**: Recent content vs. evergreen content?

**Competitive Assessment**:
- Can you create better/more comprehensive content?
- Do you have comparable domain authority?
- Are there content gaps in current results?
- Can you target a SERP feature?

### Step 6: Keyword Prioritization

Score and prioritize keywords using a framework:

**Scoring Criteria** (1-10 scale):
1. **Relevance**: Alignment with business goals (weight: 3x)
2. **Volume**: Search volume tier (weight: 2x)
3. **Difficulty**: Inverse of competition (weight: 2x)
4. **Intent**: Commercial value (weight: 2x)
5. **Opportunity**: Content gap or SERP weakness (weight: 1x)

**Formula**:
```
Priority Score = (Relevance × 3) + (Volume × 2) + ((10 - Difficulty) × 2) + (Intent × 2) + (Opportunity × 1)
```

**Output**: Ranked keyword list with priority scores

## Content Optimization Strategy

### Keyword Mapping

Map keywords to content assets:

**Approach**:
1. **Primary keyword**: One main target per page
2. **Secondary keywords**: 2-5 related variations
3. **Semantic keywords**: LSI (Latent Semantic Indexing) terms

**Rules**:
- One page per primary keyword (avoid cannibalization)
- Group related keywords on same page
- Create separate pages for different intents

### On-Page Optimization

Integrate keywords strategically:

**Critical Elements**:
1. **Title tag**: Include primary keyword near beginning (50-60 chars)
2. **Meta description**: Include primary + secondary (150-160 chars)
3. **H1 heading**: Primary keyword in clear, compelling headline
4. **H2-H3 subheadings**: Secondary and semantic keywords
5. **First paragraph**: Primary keyword in opening 100 words
6. **Body content**: Natural keyword usage (avoid stuffing)
7. **URL slug**: Primary keyword in short, readable URL
8. **Image alt text**: Descriptive text with relevant keywords

**Keyword Density**:
- Primary keyword: 1-2% of total words
- Focus on natural language over exact matches
- Use variations and synonyms
- Prioritize readability over density

### Content Depth and Quality

Match or exceed competitor content quality:

**Quality Factors**:
- **Comprehensiveness**: Cover topic thoroughly
- **Originality**: Unique insights or data
- **Depth**: Detailed explanations with examples
- **Freshness**: Current information and trends
- **Multimedia**: Images, videos, interactive elements
- **Structure**: Clear hierarchy with scannable sections

**Word Count Guidance**:
- Informational: 1,500-3,000+ words for comprehensive topics
- Commercial: 1,000-2,000 words for comparisons/reviews
- Transactional: 500-1,000 words for product pages
- Always match or exceed top-ranking content length

## Competitive Analysis Framework

### Competitor Identification

Identify SEO competitors:

**Methods**:
1. **Direct competitors**: Same business/niche
2. **SERP competitors**: Sites ranking for target keywords
3. **Domain competitors**: Sites with overlapping keyword portfolios

**Use DataForSEO**:
- `keywords_for_site` endpoint: Keywords competitors rank for
- SERP analysis: Who appears in top 10?
- Backlink analysis: Who links to competitors?

### Gap Analysis

Find keyword opportunities competitors are missing:

**Analysis Steps**:
1. Export competitor keyword rankings
2. Filter for high-value keywords (volume + intent)
3. Identify keywords competitors rank for but you don't
4. Prioritize based on relevance and difficulty

**Opportunity Types**:
- **Quick wins**: Low difficulty, decent volume, highly relevant
- **Content gaps**: Topics competitors haven't covered well
- **Weak competitors**: Keywords where low-authority sites rank

### Competitive Content Analysis

Analyze competitor content strategies:

**Assessment Points**:
- Content types (blog, tools, resources)
- Update frequency
- Content depth and quality
- Unique value propositions
- Content gaps and weaknesses

**Strategic Response**:
- Create superior content (10x content)
- Cover missed angles or perspectives
- Add unique data or insights
- Improve user experience

## Long-Tail Keyword Strategy

### Definition and Value

**Long-tail keywords**: 3+ word phrases with lower volume but higher specificity

**Benefits**:
- Lower competition (easier to rank)
- Higher conversion rates (specific intent)
- Collectively substantial traffic
- Faster results for new sites

**Example Distribution**:
- Head term: "seo tools" (50,000 searches, high difficulty)
- Mid-tail: "best seo tools" (5,000 searches, medium difficulty)
- Long-tail: "best seo tools for small business" (500 searches, low difficulty)

### Long-Tail Research

Find long-tail opportunities:

**Methods**:
1. Add modifiers to seed keywords
   - Best, top, cheap, free, how to, guide
   - Year (2024), location, industry
   - "for [audience]", "vs [alternative]"

2. Mine SERP features
   - People Also Ask questions
   - Related searches
   - Autocomplete suggestions

3. Analyze competitor long-tail
   - Keywords_for_site with volume filters
   - Lower-traffic, high-intent terms

### Long-Tail Content Strategy

Build comprehensive topic clusters:

**Hub-and-Spoke Model**:
- **Hub page**: Broad topic (e.g., "SEO Tools Guide")
- **Spoke pages**: Specific long-tail variations
  - "Free SEO Tools for Beginners"
  - "Enterprise SEO Tools Comparison"
  - "Local SEO Tools for Small Business"

**Benefits**:
- Topical authority
- Internal linking structure
- Captures diverse search variations
- Cumulative traffic impact

## Trend Analysis and Seasonality

### Identifying Trends

Use monthly_searches data to spot trends:

**Trend Types**:
- **Growing**: Increasing volume over 12 months
- **Declining**: Decreasing volume over 12 months
- **Stable**: Consistent volume
- **Seasonal**: Cyclical patterns

**Strategic Application**:
- Prioritize growing keywords
- Avoid investing in declining terms
- Plan seasonal content in advance
- Capitalize on emerging trends early

### Seasonal Keyword Strategy

Handle seasonal keywords strategically:

**Planning**:
- Create content 2-3 months before peak season
- Update and refresh annually
- Maintain year-round with off-season angles
- Build authority during off-season for peak-season ranking

## Measurement and Iteration

### Key Performance Indicators

Track keyword performance:

**Metrics**:
- **Rankings**: Position for target keywords
- **Traffic**: Organic sessions from target keywords
- **Conversions**: Goal completions from SEO traffic
- **Engagement**: Time on page, bounce rate
- **Visibility**: Total keywords ranking in top 10/20/50

### Continuous Optimization

Iterate based on performance:

**Monthly Review**:
- Identify underperforming keywords
- Analyze ranking changes
- Assess content performance
- Update optimization strategy

**Quarterly Strategy Adjustment**:
- Refresh keyword research
- Analyze competitive changes
- Adjust priorities based on results
- Expand into new keyword clusters

## Additional Resources

### Reference Files

For detailed strategies and advanced techniques, consult:

- **`references/advanced-techniques.md`** - Advanced SEO research methods and tools
- **`references/content-optimization.md`** - In-depth content optimization tactics

### Example Files

Working examples in `examples/`:

- **`examples/keyword-prioritization.json`** - Sample keyword scoring framework
- **`examples/content-brief.md`** - SEO-optimized content brief template

Use this methodology to conduct systematic, data-driven keyword research that balances metrics analysis with strategic thinking for effective SEO results.
