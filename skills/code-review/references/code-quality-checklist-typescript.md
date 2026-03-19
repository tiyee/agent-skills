# Code Quality Checklist - TypeScript

## TypeScript-Specific Patterns

### Type Safety

- **any abuse**: avoid `any`, use `unknown` instead
  ```typescript
  // Bad
  function process(data: any) { ... }

  // Good
  function process(data: unknown) { ... }
  ```
- **Excessive type assertion**: `as` assertion bypasses type checking
- **Missing type definitions**: third-party libs without types not augmented
- **Generic constraints**: generics without proper constraints cause inference failure
- **strict mode**: `strictNullChecks`, `noImplicitAny` not enabled

### Interface vs Type

- **Interface for objects**: suitable for inheritance and declaration merging
- **Type for unions/intersections**: complex type combinations use type alias
- **Duck typing**: relies on structural typing rather than nominal typing

### Async/Await

- **void vs Promise<void>**: async function return value semantics
- **Unhandled rejection**: `.catch()` or `try/catch` missing
- **Parallel vs serial**: independent operations not using `Promise.all`

### Generic Best Practices

- **Overly broad constraints**: `extends` constraint insufficient
- **Type inference failure**: explicit annotation helps inference
- **Nested conditional types**: deep conditional types hard to maintain

## Error Handling

### Anti-patterns to Flag

- **Swallowed exceptions**: empty catch block or only logging
  ```typescript
  try { ... } catch (e) { }  // Silent failure
  ```
- **any in catch**: `catch(e: any)` should use `unknown`
- **Error assertion**: using `as Error` instead of checking `instanceof`

### Best Practices

- [ ] Custom Error classes for business errors
- [ ] Result pattern instead of try/catch for expected failures
- [ ] Global error handler for uncaught exceptions

## Performance

### Object/Array Operations

- **Shallow copy vs deep copy**: misuse causes data pollution
- **Immutable pattern**: prefer spread operators over push/splice
- **Map/Set vs Object**: choose correct data structure for use case

### Memory

- **Closure references**: closures capturing large objects cause memory leaks
- **Event Listener not removed**: not cleaned up on component unmount
- **Timer not cleared**: setInterval/setTimeout not cleared

## Null/Undefined

- **Optional chaining abuse**: `a?.b?.c?.d` hides structural issues
- **Nullish coalescing**: difference between `??` and `||`
  ```typescript
  const x = value ?? "default";  // use when null/undefined
  const y = value || "default";    // use when falsy (including 0, "")
  ```
- **Non-null assertion**: `!` use sparingly, only when value is certain

## Questions

- "Can a more specific type replace any?"
- "Does this optional chain hide a design issue?"
- "Does the closure capture unnecessary references?"
