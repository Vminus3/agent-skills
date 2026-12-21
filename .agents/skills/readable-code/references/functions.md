# Functions

Keep a coherent level of abstraction. Extract a function when its name explains a meaningful operation; avoid forwarding wrappers. Prefer explicit dependencies and return values. Group parameters into a typed object only when they form a coherent concept. Keep side effects visible.

Read the call without its declaration. For new APIs, label ambiguous flags and adjacent values of the same type with named arguments or a coherent options object.

## Before

```typescript
await createTrial(userId, true, 30);
```

## After

```typescript
await createTrial(userId, { sendWelcomeEmail: true, durationDays: 30 });
```

## Why and when

The flag and unit are visible. This example assumes control of the signature and its callers. For a fixed API, name the arguments locally where useful.
