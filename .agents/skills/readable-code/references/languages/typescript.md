# TypeScript

Follow strict mode and existing lint/format rules. Prefer explicit public signatures and meaningful domain types; use local inference where clear and permitted. Use discriminated unions for meaningful alternatives, `unknown` plus narrowing at boundaries, and avoid `any`, unjustified assertions and non-null assertions. Prefer named object parameters when they clarify a real concept. Use async/await for readable sequential flows; preserve concurrency where required.

Model mutually exclusive states so callers can see which data is available.

## Before

```typescript
type Result = { ok: boolean; value?: string; error?: Error };
```

## After

```typescript
type Result =
  | { ok: true; value: string }
  | { ok: false; error: Error };
```

## Why and when

Checking `ok` now tells the reader which field exists. Use this model when partial success is impossible. Validate external data before narrowing.
