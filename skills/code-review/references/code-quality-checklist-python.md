# Code Quality Checklist - Python

## Python-Specific Patterns

### Type Hints

- **Missing type hints**: public APIs should have type annotations
  ```python
  # Bad
  def process(data):
      ...

  # Good
  def process(data: dict[str, Any]) -> list[str]:
      ...
  ```
- **Any abuse**: avoid `-> Any`, use concrete types
- **TypeVar**: generic functions use `from typing import TypeVar`
- **Protocol**: structural subtyping instead of explicit inheritance

### Async

- **async/await pairing**: cannot mix sync and async code
- **gather vs create_task**: proper concurrent execution
- **Async context**: use `aiohttp`/`asyncpg` etc. in async functions

### Decorators

- **Decorator order**: `@a` then `@b`, actual execution is `a(b(func))`
- **functools.wraps**: preserves original function metadata
- **Decorator arguments**: correct closure nesting

## Error Handling

### Anti-patterns to Flag

- **Bare except**: catching all exceptions masks problems
  ```python
  # Bad
  try:
      do_something()
  except:
      pass

  # Good
  try:
      do_something()
  except ValueError as e:
      logger.error(e)
  ```
- **Swallowed exceptions**: except block with pass or only log
- **Overly broad exception**: catching `Exception` instead of specific types

### Best Practices

- [ ] Custom exception classes inherit appropriate base class
- [ ] Exception chaining preserves original error: `raise NewError() from e`
- [ ] finally cleanup: ensure resource release
- [ ] Context managers: use `with` for automatic cleanup

## Memory & Performance

### Iterators

- **Generator expressions**: use generators instead of lists for large data
  ```python
  # Bad
  result = [f(x) for x in huge_list]

  # Good
  result = (f(x) for x in huge_list)
  ```
- **itertools**: use stdlib instead of manual implementation
- **enumerate**: correctly get index

### Memory

- **Circular references**: mutually referencing objects need GC
- **Global Interpreter Lock**: CPU-bound multithreading is ineffective
- **__slots__**: use `__slots__` for many instances to save memory

### Performance

- **String concatenation**: use `''.join()` instead of `+`
- **Local variables**: cache frequently accessed values locally
- **Caching**: `functools.lru_cache` decorator

## Imports

### Anti-patterns

- **Circular imports**: A imports B, B imports A
  ```python
  # Bad: circular
  # module_a.py
  from module_b import B
  class A(B): ...

  # module_b.py
  from module_a import A  # Error!
  ```
- **Wildcard imports**: `from module import *`
- **Mixed relative/absolute paths**: keep consistent

### Best Practices

- [ ] Stdlib → third-party → local, clear relative paths
- [ ] typing imports grouped together
- [ ] TYPE_CHECKING: import only for type checking

## Dunder Methods

### Must Implement

- **`__init__`**: constructor
- **`__repr__`**: debug-friendly string representation
- **`__str__`**: user-friendly string representation

### Context Manager

- **`__enter__`/`__exit__`**: or use `@contextmanager`

### Comparison

- **Rich comparison**: `__eq__`, `__lt__` etc., consider total ordering
  ```python
  from functools import total_ordering

  @total_ordering
  class MyClass:
      def __eq__(self, other):
          ...
      def __lt__(self, other):
          ...
  ```

## Questions

- "Should this function be async?"
- "Are all exceptions handled appropriately?"
- "How to resolve circular imports?"
- "Is a generator more appropriate than a list?"
