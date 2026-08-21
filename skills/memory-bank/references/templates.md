# Memory Bank Templates

Load this reference when initializing a Memory Bank or reconstructing a missing core file. Adapt it to the project, preserve useful established conventions, and omit empty optional sections. Never leave instructional placeholder text in delivered files.

## `projectbrief.md`

```markdown
# Project Brief

## Overview

## Goals and Success Criteria

## Core Requirements

## Scope

### In Scope

### Out of Scope

## Constraints
```

## `productContext.md`

```markdown
# Product Context

## Problem

## Users and Needs

## Intended Experience

## Product Principles
```

## `activeContext.md`

```markdown
# Active Context

## Current Focus

## Recent Changes

## Next Steps

## Pending Decisions

## Open Questions
```

Keep this file short. Link to stable requirements, decisions, and status in the other core files instead of duplicating them.

## `systemPatterns.md`

```markdown
# System Patterns

## Architecture Overview

## Component Boundaries

## Design Patterns

## Confirmed Technical Decisions

| Date | Decision | Rationale | Consequences |
| --- | --- | --- | --- |
```

## `techContext.md`

```markdown
# Technical Context

## Technology Stack

## Development Setup

## Dependencies and Services

## Technical Constraints

## Verification Commands
```

Document commands only after confirming they exist or work in the project. Describe secret configuration by variable name or mechanism, never by storing secret values.

## `progress.md`

```markdown
# Progress

## Completed

## In Progress

## Planned

## Known Issues

## Verification Status
```

Do not use arbitrary completion percentages unless the project already has a defined method for calculating them. Record what evidence supports completion when that is not obvious.
