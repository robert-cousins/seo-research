# SEO Research Plugin for Claude Code

Comprehensive SEO keyword research and competitive analysis using the DataForSEO API v3.

## Features

- **Keyword Research**: Search volume, difficulty, CPC, and trends analysis
- **SERP Analysis**: Search engine results page analysis and ranking data
- **Backlink Analysis**: Backlink profiles and link building opportunities
- **Competitor Research**: Competitive keyword and domain analysis
- **Automated Analysis**: Automatic SEO suggestions when editing content files
- **Multi-format Output**: Results displayed in terminal and saved as JSON

## Prerequisites

- Node.js >= 18.0.0
- DataForSEO API credentials (login and password)
- Sign up at [DataForSEO](https://dataforseo.com/) to get API access

## Installation

### 1. Clone or copy the plugin to your Claude plugins directory:

```bash
# The plugin should be at:
~/.claude/plugins/seo-research/
```

### 2. Install MCP server dependencies:

```bash
cd ~/.claude/plugins/seo-research/mcp-server
npm install
```

### 3. Set your API credentials as environment variables:

```bash
# For Bash - add to ~/.bashrc
echo 'export DATAFORSEO_LOGIN="your-email@example.com"' >> ~/.bashrc
echo 'export DATAFORSEO_PASSWORD="your-api-password"' >> ~/.bashrc
source ~/.bashrc

# For Zsh - add to ~/.zshrc
echo 'export DATAFORSEO_LOGIN="your-email@example.com"' >> ~/.zshrc
echo 'export DATAFORSEO_PASSWORD="your-api-password"' >> ~/.zshrc
source ~/.zshrc
```

### 4. Restart Claude Code

After setting environment variables, restart Claude Code for the changes to take effect.

### 5. Verify installation:

```
/seo-setup
```

This will validate your credentials and set up default preferences.

## Quick Start

1. Research keywords:
   ```
   /seo-research-keywords "your keyword"
   ```

2. Analyze SERP results:
   ```
   /seo-analyze-serp "search query"
   ```

3. Check competitor keywords:
   ```
   /seo-competitor-keywords "competitor-domain.com"
   ```

4. Analyze backlinks:
   ```
   /seo-backlinks "domain.com"
   ```

## Commands

| Command | Description |
|---------|-------------|
| `/seo-setup` | Configure credentials and validate connection |
| `/seo-research-keywords` | Keyword research with volume, difficulty, CPC |
| `/seo-analyze-serp` | SERP analysis for target queries |
| `/seo-backlinks` | Backlink profile analysis |
| `/seo-competitor-keywords` | Competitor keyword research |

## Agents

- **seo-content-analyzer** - Analyzes content files for SEO optimization opportunities
- **serp-competitor-analyst** - Deep competitive SERP analysis

## Configuration

Create a settings file at `.claude/seo-research.local.md` in your project for custom preferences:

```yaml
---
# Search defaults
default_search_engine: "google"  # google, bing, yahoo
default_location_code: 2840      # 2840 = United States
default_language: "en"
default_results_limit: 10

# Output configuration
output_directory: ".claude/seo-data"

# Automated analysis (hook configuration)
auto_analyze_patterns:
  - "content/**/*.md"
  - "blog/**/*.md"
  - "pages/**/*.md"
---
```

See `seo-research.local.md.example` for a complete template.

## Automated Features

When you edit markdown files in configured directories (e.g., `content/**/*.md`), the plugin automatically:
- Analyzes keyword usage and density
- Suggests related keywords
- Identifies SEO improvement opportunities

## Output Files

All analysis results are saved to `.claude/seo-data/` (configurable) as JSON files:
- `keywords-{query}-{timestamp}.json`
- `serp-{query}-{timestamp}.json`
- `backlinks-{domain}-{timestamp}.json`
- `competitor-{domain}-{timestamp}.json`

## API Cost Management

The DataForSEO API is a paid service. This plugin:
- Caches responses for 24 hours to minimize redundant API calls
- Displays cost information when available
- Implements retry logic to handle temporary failures
- Uses efficient API endpoints

Monitor your usage at [DataForSEO Dashboard](https://app.dataforseo.com/)

## Troubleshooting

### "Credentials not configured" error
1. Verify environment variables are set: `echo $DATAFORSEO_LOGIN`
2. Restart Claude Code after setting variables
3. Run `/seo-setup` to validate

### "Authentication failed" error
1. Check credentials at https://app.dataforseo.com/
2. Verify account has sufficient balance
3. Ensure no extra spaces in credentials

## Support

- DataForSEO API documentation: https://docs.dataforseo.com/v3/
- Claude Code plugin documentation: https://docs.anthropic.com/en/docs/claude-code

## License

MIT
