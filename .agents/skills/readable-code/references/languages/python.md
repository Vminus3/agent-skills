# Python

Respect the project's Python version, typing conventions and tooling.

## Types and state

- Annotate public parameters and return types, including `None`. Let obvious local types be inferred. Prefer precise types over `Any`.
- Consider dataclasses for stable domain records, `TypedDict` for fixed dictionary schemas and `Protocol` for useful structural contracts. Keep dictionaries for dynamic keys.
- Prefer immutable records when appropriate. Avoid shared mutable defaults for per-call state. Use `default_factory` for per-instance mutable dataclass fields.

## Calls and control flow

- In new APIs, use keyword-only parameters for ambiguous flags, configuration options and easily confused arguments.
- Prefer simple comprehensions. Use loops for side effects, complex filters or nested iteration that is hard to follow. Name intermediate results when lambdas, assignment expressions or chains obscure intent.
- Check `is None` when zero, false or empty values are meaningful. Make lazy evaluation, iterator consumption and mutation clear to callers.

## Effects and failures

- Keep I/O, configuration loading and application startup out of imports. Make resource ownership clear with context managers.
- Avoid decorators, descriptors, metaclasses and dynamic attribute access that hide ordinary control flow. Keep blocking operations off the event loop.
- Catch specific exceptions around the smallest relevant operation. Translate failures with `raise ... from ...`. Never rely on assertions for input validation.

## Documentation

Follow the project's docstring style, defaulting to Google style. Describe each argument except implicit `self` and `cls` in `Args`, including relevant units and constraints. Avoid repeating annotations. Include `Returns`, `Yields` or `Raises` when callers need those details.
