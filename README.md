# agent-skills

A collection of production-grade agent skills for Claude Code and other AI agent terminals.

<p align="center">
  <img src="https://img.shields.io/badge/Skills-2-blue" alt="2 Skills" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="MIT License" />
</p>

## Overview

This repository contains reusable, expert-level skills that bring senior engineer knowledge to your AI agent workflow. Each skill is self-contained with comprehensive review checklists, reference materials, and structured workflows.

## Skills

### Code Review

**Senior engineer code review with expert-level analysis.**

| Feature | Description |
|---------|-------------|
| **SOLID Analysis** | Detects Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion violations |
| **Security Scan** | XSS, injection attacks, auth gaps, secret leakage, race conditions |
| **Performance Check** | N+1 queries, unbounded memory, CPU hotspots |
| **Multi-Language** | Go, Python, TypeScript support |

**Review Severity:**

| Level | Impact | Action |
|-------|--------|--------|
| P0 | Security vulnerability, data loss risk | Must block merge |
| P1 | Logic error, SOLID violation | Should fix before merge |
| P2 | Code smell, maintainability | Fix in PR or follow-up |
| P3 | Style, naming | Optional improvement |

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

### Install

```bash
npx skills add tiyee/agent-skills --path skills/code-review
```

### Usage

```bash
/code-review              # Review current git changes
/code-review --files      # Specify files to review
/code-review --lang=go    # Focus on language-specific checks
```

## Code Review Workflow

1. **Preflight** - Scope changes with `git status` and `git diff`
2. **SOLID Check** - Detect SOLID and architecture violations
3. **Removal Plan** - Identify unused, redundant code
4. **Security Scan** - Auth, injection, race conditions
5. **Quality Scan** - Error handling, performance, boundaries
6. **Output** - Structured findings with severity levels

## Project Structure

```
agent-skills/
├── CLAUDE.md              # Claude Code instructions
├── README.md              # This file
└── skills/
    ├── code-review/
    │   ├── SKILL.md       # Skill workflow & frontmatter
    │   ├── scripts/       # CLI operations (optional)
    │   └── references/    # Review checklists
    │       ├── solid-checklist.md
    │       ├── security-checklist.md
    │       ├── code-quality-checklist.md
    │       ├── code-quality-checklist-go.md
    │       ├── code-quality-checklist-python.md
    │       ├── code-quality-checklist-typescript.md
    │       └── removal-plan.md
    └── memory-bank/
        ├── SKILL.md       # Memory Bank workflow
        └── evals/         # Evaluation tests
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

MIT
