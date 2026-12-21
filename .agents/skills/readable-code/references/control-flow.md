# Control flow

Prefer early exits for invalid inputs and exceptional cases. For simple predicates, return the expression directly: `return pr.isOpen && pr.isApproved;`. Name complex predicates. Prefer loops over long transformation chains when state or branching becomes difficult to follow. Preserve evaluation order and short-circuit semantics.

Use positive predicates and straightforward rejection conditions. Verify that opposite names actually describe complementary states.

## Before

```typescript
if (!(order.isPaid && !order.isCancelled)) {
  return;
}
```

## After

```typescript
if (!order.isPaid || order.isCancelled) {
  return;
}
```

## Why and when

Each reason to stop stands alone. Keep a single negation such as `!isPaid` when it already reads clearly.
