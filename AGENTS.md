<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# BookHub — Agent Instructions

## Project docs (source of truth)

| File | Purpose |
|------|---------|
| [docs/00-OVERVIEW.md](./docs/00-OVERVIEW.md) | Index, stack, current state |
| [docs/01-PRODUCT_SPEC.md](./docs/01-PRODUCT_SPEC.md) | ТЗ, user stories, MVP scope |
| [docs/02-DATABASE.md](./docs/02-DATABASE.md) | ER diagram, normalization, Prisma schema |
| [docs/03-ARCHITECTURE.md](./docs/03-ARCHITECTURE.md) | Clean architecture, folders, data flow |
| [docs/04-ROADMAP.md](./docs/04-ROADMAP.md) | Phased tasks TASK-001… |

## Workflow

1. Check roadmap for next incomplete task
2. **Context7 MCP (mandatory):** `resolve-library-id` → `query-docs` for task topic
3. Present **📚 Learn first** with актуальна summary from MCP (not training data alone)
4. User reads → implements following architecture layers
5. Mark task done in roadmap when user confirms

## Context7 before every task

When giving a TASK or "what's next":

1. Read topic from `docs/04-ROADMAP.md` (Topic + library ID)
2. Call Context7 MCP with task-specific query
3. Include in response: summary, key concepts, doc links, code examples from MCP
4. Add Google queries from roadmap as supplementary reading

See full protocol: [docs/04-ROADMAP.md](./docs/04-ROADMAP.md) → **AI Protocol**

## Docs for latest APIs

Context7 MCP is **installed and required** for library docs: Next.js 16, Prisma 7, NextAuth v5.
Fallback if MCP fails: official docs + `node_modules/next`.
