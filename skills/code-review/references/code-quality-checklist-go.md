# Go Code Quality — Review Reference

Use these as investigation prompts. Assign P0-P3 only after establishing the actual failure mode, impact, and likelihood for the reviewed change.

## Correctness and Reliability

### Error Handling

An ignored error is a finding when the failure can change behavior, lose context needed by the caller, or leave state inconsistent. Some best-effort cleanup paths intentionally ignore errors and should be assessed in context.

```go
// Bad — ioutil also deprecated since Go 1.16
ioutil.ReadAll(resp.Body)

// Good
data, err := io.ReadAll(resp.Body)
if err != nil {
    return fmt.Errorf("read response body: %w", err)
}
```

- Wrap with context: `fmt.Errorf("operation: %w", err)` preserves chain
- Sentinel errors: `var ErrNotFound = errors.New("not found")`
- Prefer `errors.Is()` / `errors.As()` when callers need stable error identity; string comparison is fragile unless an external dependency exposes no structured alternative
- Aggregate errors with `errors.Join()` (Go 1.20+)
- Custom error types must implement `Error() string`

### Goroutine Leaks

Every goroutine must have a defined exit path.

```go
// Bad — leaks forever
go func() {
    for { doWork() }
}()

// Good — context-driven exit
go func(ctx context.Context) {
    for {
        select {
        case <-ctx.Done():
            return
        default:
            doWork()
        }
    }
}(ctx)

// Good — WaitGroup for fan-out
var wg sync.WaitGroup
for _, item := range items {
    wg.Add(1)
    go func(item T) {
        defer wg.Done()
        process(item)
    }(item)
}
wg.Wait()
```

### Nil Hazards

- **Nil map write**: reading is safe, writing panics — always init with `make`
- **Nil pointer**: initialize struct pointers before access
- **Interface nil trap**: a non-nil interface can wrap a nil concrete value — check carefully

### Concurrent Map Access

```go
// Bad — data race
m := map[string]int{}
go func() { m["key"] = 1 }()

// Good — mutex guarded
var mu sync.RWMutex
mu.Lock()
m["key"] = 1
mu.Unlock()

// Alternative — sync.Map for workloads that match its documented use cases
```

---

## Design and Resource Management

### Context

- Usually the **first parameter**: `func Fetch(ctx context.Context, url string) error`; follow established API conventions
- Defer cancel immediately: `ctx, cancel := context.WithTimeout(p, 5*time.Second); defer cancel()`
- Avoid storing request contexts in long-lived structs unless the ownership and lifetime are explicit
- Pass context to all downstream calls (DB queries, HTTP requests, etc.)

### Memory: Slice Retention

Returning a subslice keeps the full backing array alive.

```go
// Bad — large backing array retained
func firstTen(data []byte) []byte {
    return data[:10]
}

// Good — copy breaks the reference
func firstTen(data []byte) []byte {
    out := make([]byte, 10)
    copy(out, data)
    return out
}
```

- Preallocate when size is known: `make([]T, 0, n)` / `make(map[K]V, n)`
- `append` may reallocate — don't rely on shared backing arrays after append
- Use `slices.Delete` (Go 1.21+) instead of manual re-slicing

### Channel Discipline

- Use unidirectional types in signatures: `<-chan T` (receive-only), `chan<- T` (send-only)
- Close from the **sender side only** — never the receiver
- Close exactly **once** — double-close panics; use `sync.Once` if ownership is unclear
- A nil channel in `select` silently disables that case — useful, but must be intentional
- Have an explicit reason for buffered vs unbuffered choice

### Interface Design

- **Define interfaces at the call site**, not the implementation (io.Reader pattern)
- **Small interfaces compose best** — prefer `io.Reader` over `*os.File`
- Do not introduce an interface solely to satisfy a rule; one implementation can still justify an interface at a test or ownership boundary
- Prefer generics over `any`/`interface{}` for type-safe containers (Go 1.18+)

### Defer Correctness

```go
// Args evaluated at defer call time — may capture stale values
defer cleanup(resource)  // OK if resource doesn't change

// In long or unbounded loops, scope deferred cleanup so resources are released per iteration
for _, f := range files {
    func() {
        defer f.Close()
        process(f)
    }()
}
```

---

## Additional Review Prompts

### Concurrency Primitives

| Scenario                      | Tool                          |
| ----------------------------- | ----------------------------- |
| Simple numeric counter        | `sync/atomic`                 |
| Protect shared struct/map     | `sync.Mutex`                  |
| Read-heavy, write-rare        | `sync.RWMutex`                |
| One-time initialization       | `sync.Once`                   |
| Wait for goroutine group      | `sync.WaitGroup`              |
| Rate limiting / goroutine pool | `chan struct{}` semaphore     |

### Performance

- For measured or clearly hot repeated concatenation, consider `strings.Builder`; simple `+` remains clearer and efficient enough in many paths
- Avoid `string ↔ []byte` round-trips in hot paths
- Compile regexes once at package level, not inside functions
- Avoid `reflect` in hot paths — prefer `go generate` for type-safe codegen

### Version-aware Go

Read the `go` directive in the `go.mod` that owns each changed file. Account for file-level Go version build constraints and the project's minimum supported toolchain. A newer local toolchain or `toolchain` directive alone does not raise that minimum. If the target is unknown, qualify version-dependent advice.

Use the index in [FEATURES.md](go/FEATURES.md) to check the minimum version and behavior of a relevant feature. For example, check whether switching JSON encoders changes the on-wire value consumed by a caller. A build failure on the minimum supported Go version or a broken caller contract can justify a finding. Offer equivalent rewrites as optional suggestions when the user asks for modernization. For structured logging, also consider `log/slog` on Go 1.21+.

---

## Review Triggers

| Area        | Question                                                              |
| ----------- | --------------------------------------------------------------------- |
| Errors      | Is every returned error checked and wrapped with context?             |
| Goroutines  | How does this goroutine exit? What is its lifetime?                   |
| Channels    | Who closes this channel? Can it be closed more than once?             |
| Context     | Is `ctx` the first param? Is `cancel()` deferred immediately?        |
| Memory      | Does any subslice or post-append reference retain a large array?      |
| Concurrency | Is all shared state protected? Has `go test -race` been run?          |
| Interface   | Does this interface have more than one concrete implementation?        |
| Deprecation | Is `ioutil` / `io/ioutil` used? (deprecated since Go 1.16)           |
