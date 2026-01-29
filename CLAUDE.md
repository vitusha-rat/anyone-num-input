# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Communication

Communicate with the user in Russian (русский язык).

## Development Workflow

### Critical Approach

- **SEARCH FIRST** - Use codebase search/grep/MCP tools to find similar functionality before implementing
- **REUSE FIRST** - Check existing functions/patterns/structure. Extend before creating new
- **NO ASSUMPTIONS** - Only use files read, user messages, tool results. Missing info? Search then ask user
- **CHALLENGE IDEAS** - If you see flaws/risks/better approaches, say so directly

### MCP Tools Usage

- Use `context7` MCP for actual npm package documentation
- Use `sequential-thinking` MCP to better plan and execute complex tasks
- Use `exa` MCP to crawl, search and analyze internet resources

### After Changes

- Check browser console for errors after implementing changes
- Run `yarn lint` for lint check

### Git Commit Guidelines

- **Keep commit messages short** - Single-line (50-70 characters max)
- **Format**: `type: brief description` (e.g., `feat: add numeric input`, `fix: resolve formatting bug`)
- Common types: `feat`, `fix`, `refactor`, `docs`, `chore`, `style`

## Build & Development Commands

```bash
yarn dev        # Start Vite dev server
yarn build      # TypeScript check + production build
yarn lint       # Run ESLint
yarn preview    # Preview production build
```

## Architecture Overview

Simple React application with Vite:

```
src/
├── components/     → Reusable UI components
│   └── NumericInput.tsx  → Main component for this test task
├── assets/         → Static assets (images)
├── App.tsx         → Main application component
└── main.tsx        → Entry point
```

### Key Technical Constraints

- **TypeScript strict mode** - `any` is prohibited, use `unknown` with type guards
- **No code comments** - Write self-explanatory code
- **CSS Modules or plain CSS** - Keep styles close to components
- **Components should be reusable** - Design for reuse in other parts of application

## Test Task Requirements

NumericInput component must:
1. Only allow digits input
2. Format numbers with spaces as thousand separators (1442 → "1 442")
3. Auto-resize width based on content (min-width: 72px)
4. Be reusable across the application

## Prohibited Actions

- **DO NOT WRITE DOCS** unless explicitly asked
- **NEVER run start commands** (yarn dev) - assume dev server is always running
