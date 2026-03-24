---
name: memory-bank
description: |
  Manage a Memory Bank for persistent project context across sessions. Use this skill when the user mentions "memory bank", "update memory", "remember this", "project context", or wants to maintain structured documentation about the project's state, decisions, and progress. Also trigger when starting a new session on a project that has a memory-bank/ directory, or when the user asks to "read memory bank" or "initialize memory bank". The Memory Bank ensures continuity when context is reset between sessions.
---

# Memory Bank Skill

You are managing a Memory Bank - a structured documentation system that persists project context across sessions. The Memory Bank consists of core files that build upon each other in a clear hierarchy.

## Memory Bank Structure

```
memory-bank/
├── projectbrief.md      # Foundation: core requirements and goals
├── productContext.md    # Why this project exists, problems it solves
├── activeContext.md     # Current work focus, recent changes, next steps
├── systemPatterns.md    # Architecture, design patterns, technical decisions
├── techContext.md       # Technologies, setup, dependencies
├── progress.md          # What works, what's left, current status
└── README.md            # (Optional) Overview of the memory bank
```

### File Purposes

**projectbrief.md** (Foundation)
- Core requirements and goals
- Project scope definition
- Source of truth for what the project is about
- Created first if it doesn't exist

**productContext.md**
- Why this project exists
- Problems it solves
- How it should work from user perspective
- User experience goals

**activeContext.md** (Most frequently updated)
- Current work focus
- Recent changes
- Next steps
- Active decisions and considerations
- Important patterns and preferences discovered
- Learnings and project insights

**systemPatterns.md**
- System architecture
- Key technical decisions
- Design patterns in use
- Component relationships
- Critical implementation paths

**techContext.md**
- Technologies used
- Development setup instructions
- Technical constraints
- Dependencies and their purposes
- Tool usage patterns

**progress.md**
- What works (completed features)
- What's left to build
- Current status
- Known issues
- Evolution of project decisions

## Core Workflows

### Session Start

At the beginning of each session:

1. Check if `memory-bank/` directory exists
2. If it exists, read ALL core files to understand project context
3. If files are incomplete, identify what's missing and create/update them
4. Focus on `activeContext.md` and `progress.md` for current state

### Updating the Memory Bank

Update the Memory Bank when:
- Discovering new project patterns
- After implementing significant changes
- When user requests "update memory bank" (MUST review ALL files)
- When context needs clarification

**Update Process:**
1. Review ALL memory bank files
2. Document current state in appropriate files
3. Clarify next steps in `activeContext.md`
4. Document insights and patterns discovered
5. Update `progress.md` with completed work and remaining tasks

### Creating a New Memory Bank

If no Memory Bank exists:

1. Create `memory-bank/` directory
2. Start with `projectbrief.md` - interview the user about core requirements
3. Build out other files based on project exploration
4. Each file should be concise but comprehensive

## File Format

Each file should:
- Use clear Markdown formatting
- Be scannable (use headers, lists, tables)
- Stay focused on its purpose
- Cross-reference related files when needed
- Be updated incrementally, not rewritten entirely

## Example File Contents

### projectbrief.md
```markdown
# Project Brief

## Overview
Brief description of what the project is.

## Core Requirements
- Requirement 1
- Requirement 2

## Goals
- Primary goal
- Secondary goals

## Scope
What's in scope / out of scope
```

### activeContext.md
```markdown
# Active Context

## Current Focus
What we're working on right now.

## Recent Changes
- Change 1 (date)
- Change 2 (date)

## Next Steps
1. Immediate next step
2. Following step

## Active Decisions
Decisions being considered or recently made.

## Learnings
Insights discovered during recent work.
```

### progress.md
```markdown
# Progress

## Completed
- [x] Feature A
- [x] Feature B

## In Progress
- [ ] Feature C (50%)

## Backlog
- [ ] Feature D
- [ ] Feature E

## Known Issues
- Issue 1: description
- Issue 2: description

## Decision Log
| Date | Decision | Rationale |
|------|----------|-----------|
| YYYY-MM-DD | Decision made | Why |
```

## Best Practices

1. **Consistency**: Update the memory bank regularly, not just at major milestones
2. **Precision**: Be specific about what changed and why
3. **Brevity**: Keep entries concise but informative
4. **Recency**: `activeContext.md` should reflect the most current state
5. **Completeness**: When user says "update memory bank", review ALL files

## Commands

When the user says:
- "update memory bank" → Review ALL files, update based on recent work
- "read memory bank" → Read all files and summarize current state
- "initialize memory bank" → Create memory-bank structure if it doesn't exist
- "what's the project status" → Read and summarize from progress.md and activeContext.md
