# Code Quality Checklist - Go

## Go-Specific Patterns

### Error Handling

- **Unchecked errors**: Most common Go bug
  ```go
  // Bad
  ioutil.ReadAll(resp.Body)

  // Good
  data, err := ioutil.ReadAll(resp.Body)
  if err != nil {
      return err
  }
  ```
- **Error wrapping**: Use `fmt.Errorf("operation: %w", err)` to preserve error chain
- **Sentinel errors**: Define `var ErrNotFound = errors.New("not found")` instead of string comparison
- **Defer cleanup**: defer runs even on error path, mind the order

### Anti-patterns to Flag

- **Empty interface**: `interface{}` abuse, use concrete interfaces
- **Goroutine leak**: goroutine started but never exits
- **Context leak**: context not passed or not cancelled
- **Nil pointer**: struct pointer accessed without initialization

### Best Practices

- [ ] Errors as last return value
- [ ] Custom error types implement `Error()` method
- [ ] Use `errors.Is()` / `errors.As()` for error checking
- [ ] `defer` for resource cleanup
- [ ] Short variable declaration `:=` in clear scope

## Concurrency

### Goroutine Leaks

- **No wait for completion**: goroutine started without wait mechanism
  ```go
  // Bad
  go func() { doWork() }()

  // Good
  var wg sync.WaitGroup
  wg.Add(1)
  go func() {
      defer wg.Done()
      doWork()
  }()
  wg.Wait()
  ```

### Channel Patterns

- **Unidirectional channel**: Use `<-chan` or `chan<-` for function parameters
- **Close once**: channel should only be closed once
- **Nil channel**: send/receive on nil channel blocks forever
- **Buffered vs unbuffered**: have explicit reason for choice

### Mutex vs Atomic

- **Fine-grained protection**: Prefer sync.Mutex
- **Read-write lock**: Use RWMutex for read-heavy workloads
- **Atomic operations**: Use atomic for simple counters

## Memory

### Slice Operations

- **Slice leak**: passing large slice retains memory
  ```go
  // Bad: retains large array
  func process(data []byte) []byte {
      return data[:10]  // underlying array still retained
  }

  // Good: copy only needed portion
  func process(data []byte) []byte {
      result := make([]byte, 10)
      copy(result, data)
      return result
  }
  ```
- **Append semantics**: slice capacity doubles, understand behavior
- **slices.Delete**: use stdlib instead of manual deletion

### Map Operations

- **Nil map**: reading nil map is safe, writing panics
- **Concurrent map access**: must use sync.Map or mutex
- **Map preallocation**: preallocate when size is known to reduce resizing

## Interface

### Interface Design

- **Interfaces defined by callers**: small interface principle (io.Reader, io.Writer)
- **Empty interface**: `interface{}` consider `any` (Go 1.18+)
- **Interface pollution**: unnecessary interface abstractions

### Composition

- **Embedding vs delegation**: struct embedding for interface fields
- **Functional options**: alternative to constructor optional parameters

## Performance

### String Operations

- **String concatenation**: use `strings.Builder` instead of `+` for multiple concatenations
- **string to []byte**: avoid unnecessary conversions
- **Regex precompilation**: compile regex in init or package variable

### Avoid Reflection

- **reflect package**: slow and unsafe
- **Code generation**: prefer `go generate`

## Questions

- "Are all errors checked?"
- "How do goroutines exit?"
- "When is this channel closed?"
- "Is context properly passed and cancelled?"
