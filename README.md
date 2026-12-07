# agent-skills

A collection of production-grade skills for Agent Skills-compatible AI agents.

<p align="center">
  <img src="https://img.shields.io/badge/Skills-2-blue" alt="2 Skills" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="MIT License" />
</p>

## Overview

This repository contains reusable, expert-level skills that bring senior engineer knowledge to your AI agent workflow. Each skill is self-contained with comprehensive review checklists, reference materials, and structured workflows.

The portable core follows the [Agent Skills specification](https://agentskills.io/specification). Skills keep discovery and behavior in `SKILL.md` and do not depend on one provider's metadata, tool names, or output directives.

## Skills

### Code Review

**Senior engineer code review with expert-level analysis.**

| Feature | Description |
|---------|-------------|
| **SOLID Analysis** | Detects Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion violations |
| **Security Scan** | XSS, injection attacks, auth gaps, secret leakage, race conditions |
| **Performance Check** | N+1 queries, unbounded memory, CPU hotspots |
| **Multi-Language** | Go, Python, TypeScript support |
| **Go Feature Checks** | Verify language and standard-library compatibility against the module's Go version and existing behavior |

**Review Severity:**

| Level | Impact | Action |
|-------|--------|--------|
| P0 | Immediately exploitable critical issue, likely irreversible data loss, or widespread outage | Block merge immediately |
| P1 | High-confidence functional, authorization, integrity, or major reliability regression | Fix before merge |
| P2 | Limited-impact defect or substantial, evidenced maintainability risk | Fix in PR or follow-up |
| P3 | Low-impact but specific and actionable improvement | Optional |

### Memory Bank

**Persistent project context across sessions.**

| Feature | Description |
|---------|-------------|
| **Session Continuity** | Maintains context when sessions reset |
| **Structured Documentation** | Core files with clear hierarchy and purpose |
| **Progress Tracking** | Tracks what works, what's left, and current status |
| **Decision Logging** | Records architectural decisions and rationale |

**Memory Bank Files:**

| File | Purpose |
|------|---------|
| `projectbrief.md` | Foundation: core requirements and goals |
| `productContext.md` | Why this project exists, problems it solves |
| `activeContext.md` | Current work focus, recent changes, next steps |
| `systemPatterns.md` | Architecture, design patterns, technical decisions |
| `techContext.md` | Technologies, setup, dependencies |
| `progress.md` | What works, what's left, current status |

## Quick Start

### Code Review

Using npm:

```bash
npx skills add tiyee/agent-skills --path skills/code-review
```

Using pnpm:

```bash
pnpm dlx skills add tiyee/agent-skills --path skills/code-review
```

Compatible clients can also discover the unchanged skill from `.agents/skills/code-review/` or from their documented client-specific skill directory.

```bash
/code-review                         # Review staged, unstaged, and untracked changes
/code-review --staged                # Review staged changes only
/code-review --files=src/api         # Review a file or directory scope
/code-review --lang=go               # Apply Go-specific guidance
/code-review --base=main             # Compare the branch with a base
```

### Memory Bank

Using npm:

```bash
npx skills add tiyee/agent-skills --path skills/memory-bank
```

Using pnpm:

```bash
pnpm dlx skills add tiyee/agent-skills --path skills/memory-bank
```

Compatible clients can also discover the unchanged skill from `.agents/skills/memory-bank/` or from their documented client-specific skill directory. Repository Markdown files remain the persistence source; no provider-specific memory API is required.

Example requests:

```text
Read the memory bank and summarize the current project status.
Audit the memory bank against the repository without changing files.
Initialize a memory bank for this project.
Update the memory bank with the work completed in this session.
```

## Code Review Workflow

1. **Resolve Scope** - Honor explicit files, staged changes, base, commit, or all local changes
2. **Establish Context** - Inspect affected callers, tests, contracts, configuration, and trust boundaries
3. **Route Guidance** - Load only the references relevant to the diff
4. **Gate on Evidence** - Require a concrete trigger, impact, location, and feasible fix
5. **Output** - Report findings, validation, and residual risk without modifying files

## Memory Bank Workflow

1. **Select Mode** - Distinguish read-only status, audit, update, and initialization
2. **Inspect Evidence** - Check relevant project documentation, code, configuration, and tests
3. **Resolve Ownership** - Store each fact in one canonical Memory Bank file
4. **Protect Context** - Preserve custom sections and omit secrets or unnecessary personal data
5. **Verify Consistency** - Reconcile current focus, durable decisions, and implementation status
6. **Report** - List sources, changes, conflicts, and remaining unknowns

## Project Structure

```
agent-skills/
├── README.md              # This file
└── skills/
    ├── code-review/
    │   ├── SKILL.md       # Skill workflow & frontmatter
    │   ├── README.md      # Installation and usage
    │   ├── evals/         # Behavioral cases and fixtures
    │   └── references/    # Review checklists
    │       ├── solid-checklist.md
    │       ├── security-checklist.md
    │       ├── code-quality-checklist.md
    │       ├── code-quality-checklist-go.md
    │       ├── go/FEATURES.md
    │       ├── code-quality-checklist-python.md
    │       ├── code-quality-checklist-typescript.md
    │       └── removal-plan.md
    └── memory-bank/
        ├── SKILL.md       # Memory Bank workflow and safety boundaries
        ├── README.md      # Installation, compatibility, and usage
        ├── references/    # Templates loaded for initialization or reconstruction
        └── evals/         # Behavioral cases and fixture projects
```

## Adding New Skills

Create a new skill following the structure:

```
skills/
└── your-skill/
    ├── SKILL.md           # Required: name, description, workflow
    ├── scripts/           # Optional: CLI helpers
    └── references/        # Optional: loaded on demand
```

### SKILL.md Frontmatter

```yaml
---
name: skill-name
description: "Brief description for skill discovery"
---

# Skill Name

## Overview
...
```

## License

MIT. The Go feature catalog includes its [Apache License 2.0](skills/code-review/references/go/LICENSE).
