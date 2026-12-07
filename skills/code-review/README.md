# Code Review

A comprehensive code review skill for AI agents. Performs structured reviews with a senior engineer lens, covering architecture, security, performance, and code quality.

The portable core follows the [Agent Skills specification](https://agentskills.io/specification): behavior and discovery live in `SKILL.md`, with detailed guidance loaded from `references/`. It does not require provider-specific agent metadata or output directives.

## Installation

Using npm:

```bash
npx skills add tiyee/agent-skills --path skills/code-review
```

Using pnpm:

```bash
pnpm dlx skills add tiyee/agent-skills --path skills/code-review
```

For clients that scan the cross-client convention, the same directory can be installed as `.agents/skills/code-review/`. If a client uses another discovery location, point it at this unchanged skill directory; no provider-specific rewrite is required.

## Features

- **SOLID Principles** - Detect SRP, OCP, LSP, ISP, DIP violations
- **Security Scan** - XSS, injection, SSRF, race conditions, auth gaps, secrets leakage
- **Performance** - N+1 queries, CPU hotspots, missing cache, memory issues
- **Error Handling** - Swallowed exceptions, async errors, missing boundaries
- **Boundary Conditions** - Null handling, empty collections, off-by-one, numeric limits
- **Removal Planning** - Identify dead code with safe deletion plans
- **Multi-language** - Go, Python, TypeScript specific rules
- **Go feature checks** - Check language and standard-library changes against the module's minimum Go version and its callers' expected behavior

## Usage

Example requests:

```text
/code-review                         # Review all local changes
/code-review --staged                # Review staged changes only
/code-review --files=src/api         # Review a file or directory scope
/code-review --lang=go               # Apply Go-specific guidance
/code-review --base=main             # Review the branch against a base
Review commit abc123 without changing files.
```

With no narrower scope, the skill inventories unstaged, staged, and untracked files. It reports evidence-backed findings before making any fixes.

## Workflow

1. **Resolve Scope** - Honor file, staged, base, commit, or default all-local-change scope
2. **Establish Context** - Inspect affected callers, tests, contracts, configuration, and trust boundaries
3. **Route Guidance** - Load only the applicable general, security, architecture, removal, and language references
4. **Gate on Evidence** - Require a concrete trigger, impact, changed location, and feasible remediation
5. **Report** - Present findings by severity with validation and residual risk
6. **Confirm** - Wait for explicit authorization before implementing fixes

## Severity Levels

| Level | Meaning | Action |
|-------|------|--------|
| P0 | Immediately exploitable critical issue, likely irreversible data loss, or widespread outage | Block merge and remediate immediately |
| P1 | High-confidence functional, authorization, integrity, or major reliability regression | Fix before merge |
| P2 | Limited-impact defect or substantial, evidenced maintainability risk | Fix or track a follow-up |
| P3 | Low-impact but specific and actionable improvement | Optional |

## Structure

```
code-review/
├── SKILL.md                 # Main skill definition
├── README.md                # Installation and usage
├── evals/
│   ├── evals.json           # Behavioral review cases
│   └── fixtures/            # Small review inputs
└── references/
    ├── solid-checklist.md   # SOLID smell prompts
    ├── security-checklist.md    # Security & reliability
    ├── code-quality-checklist.md # Base error, perf, boundaries
    ├── code-quality-checklist-go.md # Go-specific rules
    ├── go/FEATURES.md        # Go feature index and examples by version
    ├── code-quality-checklist-python.md # Python-specific rules
    ├── code-quality-checklist-typescript.md # TypeScript-specific rules
    └── removal-plan.md      # Deletion planning template
```

## References

Each checklist provides detailed prompts and anti-patterns:

- **solid-checklist.md** - Evidence-gated SOLID and structural review prompts
- **security-checklist.md** - Threat-model prompts for auth, input, concurrency, crypto, and supply chain
- **code-quality-checklist.md** - Finding evidence gate plus general correctness and operational prompts
- **code-quality-checklist-go.md** - Go: error handling, goroutine, channel, memory
- **[Go feature catalog](references/go/FEATURES.md)** - Version requirements, before-and-after examples, and behavior to verify when modernizing Go code
- **code-quality-checklist-python.md** - Python: type hints, async, decorators
- **code-quality-checklist-typescript.md** - TypeScript: any abuse, generics, immutability
- **removal-plan.md** - Safe vs deferred deletion with rollback plans

## License

MIT. The Go feature catalog is adapted from JetBrains' Modern Go Guidelines under the [Apache License 2.0](references/go/LICENSE).
