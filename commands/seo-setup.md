---
description: Configure DataForSEO API credentials and validate connection
allowed-tools: Read, Write, Edit, AskUserQuestion, Bash
---

# SEO Research Plugin Setup

Configure DataForSEO API credentials for the SEO research plugin.

## Instructions

Follow these steps to set up the plugin:

### Step 1: Explain Authentication Method

Inform the user:

```
DataForSEO API credentials must be set as environment variables.
This is more secure than storing credentials in files.

You'll need to:
1. Get your API credentials from https://dataforseo.com/ dashboard
2. Set them as environment variables in your shell profile
```

### Step 2: Gather API Credentials

Use AskUserQuestion to collect:
1. DataForSEO API login (email)
2. DataForSEO API password

### Step 3: Guide Environment Variable Setup

Based on the user's shell (detect from $SHELL or ask), provide instructions:

**For Bash (~/.bashrc or ~/.bash_profile):**
```bash
echo 'export DATAFORSEO_LOGIN="[user-provided-login]"' >> ~/.bashrc
echo 'export DATAFORSEO_PASSWORD="[user-provided-password]"' >> ~/.bashrc
source ~/.bashrc
```

**For Zsh (~/.zshrc):**
```bash
echo 'export DATAFORSEO_LOGIN="[user-provided-login]"' >> ~/.zshrc
echo 'export DATAFORSEO_PASSWORD="[user-provided-password]"' >> ~/.zshrc
source ~/.zshrc
```

**For Fish (~/.config/fish/config.fish):**
```fish
set -Ux DATAFORSEO_LOGIN "[user-provided-login]"
set -Ux DATAFORSEO_PASSWORD "[user-provided-password]"
```

Tell the user:
- After setting environment variables, restart Claude Code for changes to take effect
- Credentials are stored in your shell profile, not in project files
- Never commit credentials to version control

### Step 4: Create Settings File for Preferences

Create `.claude/seo-research.local.md` for non-credential settings:

```yaml
---
# Search engine defaults
default_search_engine: "google"
default_location_code: 2840      # United States
default_language: "en"
default_results_limit: 10

# Output configuration
output_directory: ".claude/seo-data"

# Automated analysis settings (patterns that trigger auto-SEO analysis on edit)
auto_analyze_patterns:
  - "content/**/*.md"
  - "blog/**/*.md"
  - "pages/**/*.md"

# Advanced settings
cache_duration_hours: 24
---

# SEO Research Configuration

Plugin preferences for the SEO Research plugin.
API credentials are set via environment variables (DATAFORSEO_LOGIN, DATAFORSEO_PASSWORD).
```

### Step 5: Create Output Directory

Create the output directory:

```bash
mkdir -p .claude/seo-data
```

Add to `.gitignore` if not already present:
```
.claude/seo-data/
.claude/*.local.md
```

### Step 6: Validate Credentials

**Important**: The user must restart Claude Code after setting environment variables.

After confirming the user has:
1. Set environment variables
2. Restarted Claude Code (or sourced their shell profile)

Use the `dataforseo_validate_credentials` MCP tool to test:

Report results:
- **Success**: "✓ Credentials validated! Account balance: $[X.XX]"
- **Failure**: "✗ Validation failed: [error]. Check your credentials and ensure you restarted Claude Code."

### Step 7: Provide Next Steps

```
✓ SEO Research plugin configured!

Commands available:
• /seo:research-keywords "keyword" - Search volume, CPC, competition
• /seo:analyze-serp "query" - SERP analysis and competition
• /seo:backlinks "domain.com" - Backlink profile analysis
• /seo:competitor-keywords "domain.com" - Competitor keyword research

Results saved to: .claude/seo-data/
```

## Quick Setup (Alternative)

For users who want to set credentials for just the current session:

```bash
export DATAFORSEO_LOGIN="your-login"
export DATAFORSEO_PASSWORD="your-password"
```

Note: Session-only credentials are lost when the terminal closes.

## Error Handling

**"Credentials not configured" error:**
- Verify environment variables are set: `echo $DATAFORSEO_LOGIN`
- Restart Claude Code after setting variables
- Check for typos in variable names

**"Authentication failed" error:**
- Verify credentials at https://app.dataforseo.com/
- Check account has sufficient balance
- Ensure no extra spaces in credentials

## Notes

- Environment variables are the secure, standard way to handle API credentials
- The `.claude/seo-research.local.md` file stores preferences only, not credentials
- Multiple projects can share the same credentials via shell environment
