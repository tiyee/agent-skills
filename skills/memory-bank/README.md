# Memory Bank

A portable Agent Skill for maintaining durable, repository-local project context across sessions. It reads, audits, initializes, and updates structured Markdown files without relying on a provider's proprietary memory service.

The core follows the [Agent Skills specification](https://agentskills.io/specification): discovery and behavior live in `SKILL.md`, while initialization templates are loaded from `references/` only when needed.

## Installation

Using npm:

```bash
npx skills add tiyee/agent-skills --path skills/memory-bank
```

Using pnpm:

```bash
pnpm dlx skills add tiyee/agent-skills --path skills/memory-bank
```

For clients that scan the cross-client convention, install the same directory as `.agents/skills/memory-bank/`. If a client uses another discovery location, point it at this unchanged skill directory.

## Example Requests

```text
Read the memory bank and summarize the current project status.
Audit the memory bank against the repository without changing files.
Initialize a memory bank for this project.
Update the memory bank with the work completed in this session.
```

## Operating Modes

| Mode | Behavior |
| --- | --- |
| Read/status | Summarizes repository-local context without writing files |
| Audit | Compares recorded claims with project evidence and reports conflicts |
| Update | Changes only the relevant Memory Bank files after inspecting evidence |
| Initialize | Creates the conventional six-file structure from verified project facts |

## Core Files

| File | Purpose |
| --- | --- |
| `projectbrief.md` | Goals, requirements, scope, and success criteria |
| `productContext.md` | User problem, intended experience, and rationale |
| `activeContext.md` | Current focus, recent changes, next steps, and pending decisions |
| `systemPatterns.md` | Architecture, patterns, and confirmed technical decisions |
| `techContext.md` | Stack, setup, dependencies, constraints, and tooling |
| `progress.md` | Feature status, remaining work, known issues, and verification state |

Repository Markdown is the only persistence mechanism owned by this skill. It does not require provider-specific agent metadata, chat memory, slash commands, tool names, or output directives.

## Structure

```text
memory-bank/
├── SKILL.md
├── README.md
├── evals/
│   ├── evals.json
│   └── fixtures/
└── references/
    └── templates.md
```

## License

MIT
