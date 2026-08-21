# Code Quality Checklist - TypeScript

Use these as investigation prompts. Follow the repository's TypeScript version, compiler configuration, runtime, and mutation conventions; assign severity from demonstrated impact.

## TypeScript-Specific Patterns

### Type Safety

- **`any` at trust boundaries**: prefer `unknown` plus validation when data is genuinely untrusted; localized `any` can be an intentional interoperability escape hatch
  ```typescript
  // Bad
  function process(data: any) { ... }

  // Good
  function process(data: unknown) { ... }
  ```
- **Excessive type assertion**: `as` assertion bypasses type checking
- **Missing type definitions**: third-party libs without types not augmented
- **Generic constraints**: generics without proper constraints cause inference failure
- **strictness mismatch**: new code weakens guarantees promised by the repository's compiler configuration; enabling stricter project-wide options is a migration decision, not a line-level finding

### Interface vs Type

- **Interface for objects**: useful when declaration merging or interface extension is intentional
- **Type for unions/intersections**: useful for unions and computed compositions; do not report interface-versus-type preference without a concrete consequence
- **Duck typing**: relies on structural typing rather than nominal typing

### Async/Await

- **void vs Promise<void>**: async function return value semantics
- **Unhandled rejection**: `.catch()` or `try/catch` missing
- **Parallel vs serial**: check whether independent operations can run concurrently, while accounting for rate limits, ordering, failure semantics, and bounded concurrency

### Generic Best Practices

- **Constraint mismatch**: A generic permits values the implementation cannot safely handle or rejects values promised by its public contract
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

- [ ] Error representation matches how callers discriminate and recover from expected failures
- [ ] Custom `Error`, result types, exceptions, or framework handlers are used consistently at the appropriate boundary
- [ ] Unhandled failures reach an application-level reporting or termination boundary when the runtime provides one

## Performance

### Object/Array Operations

- **Shallow copy vs deep copy**: misuse causes data pollution
- **Mutation semantics**: flag mutation only when callers expect immutability or shared references make it unsafe; spread copies can also create material allocation cost
- **Map/Set vs Object**: choose correct data structure for use case

### Memory

- **Closure references**: closures capturing large objects cause memory leaks
- **Event Listener not removed**: not cleaned up on component unmount
- **Timer not cleared**: setInterval/setTimeout not cleared

## Null/Undefined

- **Optional chaining**: investigate chains that silently convert a required invariant into `undefined`; do not flag safe navigation by depth alone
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
