# Refactoring

Preserve observable behavior, evaluation order, side effects and error contracts unless explicitly changing them. Make focused changes; use characterization tests where behavior is unclear. Avoid unrelated cleanup. Report risks and verification gaps.

Name a guard without moving work across it.

## Before

```typescript
if (user.isActive && await hasAccess(user)) {
  await openProject();
}
```

## After

```typescript
const canOpen = user.isActive && await hasAccess(user);
if (canOpen) {
  await openProject();
}
```

## Why and when

An inactive user still skips the access request. Hoisting `await hasAccess(user)` into an unconditional assignment would change behavior. Keep the original guard if the name adds little.
