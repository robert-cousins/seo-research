# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a Claude Code plugin that provides SEO keyword research and competitive analysis using the DataForSEO API v3. The plugin exposes functionality through slash commands, agents, skills, hooks, and an MCP server.

## Development Commands

### MCP Server
```bash
cd mcp-server && npm install    # Install dependencies (Node.js >=18 required)
cd mcp-server && npm start      # Start MCP server for testing
```

The MCP server is automatically started by Claude Code via `.mcp.json` configuration.

## Architecture

### Plugin Components

```
.claude-plugin/plugin.json  - Plugin manifest (name, version, metadata)
.mcp.json                   - MCP server configuration
commands/                   - Slash commands (/seo-setup, /seo-research-keywords, etc.)
agents/                     - Subagents (seo-content-analyzer, serp-competitor-analyst)
skills/                     - Knowledge skills (dataforseo-api, seo-methodology)
hooks/                      - Event hooks (PostToolUse for auto-analysis)
mcp-server/                 - Node.js MCP server for DataForSEO API
```

### API Authentication

Credentials are passed to the MCP server via environment variables:
- `DATAFORSEO_LOGIN` - Your DataForSEO email/login
- `DATAFORSEO_PASSWORD` - Your DataForSEO API password

The `.mcp.json` file references these variables:
```json
"env": {
  "DATAFORSEO_LOGIN": "${DATAFORSEO_LOGIN}",
  "DATAFORSEO_PASSWORD": "${DATAFORSEO_PASSWORD}"
}
```

Users must set these in their shell profile (~/.bashrc or ~/.zshrc) and restart Claude Code.

### Data Flow

1. **User invokes command** → Command markdown instructs Claude to use MCP tools
2. **MCP server** handles API calls with authentication, caching (24h), and retry logic
3. **Results** displayed in terminal and saved to `.claude/seo-data/` as JSON

### MCP Server Tools

The server (`mcp-server/index.js`) exposes these tools:
- `dataforseo_validate_credentials` - Test API connection
- `dataforseo_research_keywords` - Search volume, CPC, competition data
- `dataforseo_analyze_serp` - SERP analysis with ranking data
- `dataforseo_get_backlinks` - Backlink profile analysis
- `dataforseo_competitor_keywords` - Domain keyword research

### Configuration

User preferences stored in `.claude/seo-research.local.md` (gitignored) with YAML frontmatter:
```yaml
---
default_location_code: 2840  # USA
default_language: "en"
auto_analyze_patterns:
  - "content/**/*.md"
---
```

Note: API credentials are NOT stored in this file - they come from environment variables.

### Hook System

The PostToolUse hook in `hooks/hooks.json` monitors Write/Edit operations. When markdown files in configured patterns are edited, it triggers automatic SEO quick-scan analysis.

## Key Conventions

- Commands use markdown frontmatter for metadata (`description`, `argument-hint`, `allowed-tools`)
- Command names come from filenames (e.g., `seo-setup.md` → `/seo-setup`)
- Agents define trigger conditions in the `description` frontmatter field
- Agent `tools` field uses comma-separated string format, not arrays
- Skills use `name` field matching the directory name
- MCP tools are prefixed with `dataforseo_`
- API responses are cached in-memory for 24 hours to minimize costs
