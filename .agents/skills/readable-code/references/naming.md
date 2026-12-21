# Naming

Use domain terms consistently: `installationToken` instead of `t`, `pullRequestNumber` instead of `n`. Use verbs for actions and predicates such as `isProtected` for booleans. Include units where ambiguity matters (`timeoutMs`). Avoid redundant type suffixes and misleading names. Short loop indices are fine in narrow scopes.

Prefer the domain term a colleague would use for the result. Check that the implementation supports every promise in the name.

## Before

```typescript
const filteredInvoices = invoices.filter(i => !i.isPaid && i.dueDate < today);
```

## After

```typescript
const overdueInvoices = invoices.filter(
  invoice => !invoice.isPaid && invoice.dueDate < today,
);
```

## Why and when

The name explains why these invoices belong together. If the business allows a grace period, use `unpaidPastDueInvoices` until the rule accounts for it.
