# Comments

Document reasons, invariants, units, security assumptions and external contracts. Avoid comments that merely repeat code. Use public API documentation when required by project conventions. Update stale comments alongside changes.

Explain the constraint a maintainer might accidentally break.

## Before

```typescript
// Round the tax.
const tax = roundToCents(lineTax);
```

## After

```typescript
// The billing provider reconciles tax per line before summing the invoice.
const tax = roundToCents(lineTax);
```

## Why and when

The reason explains why moving rounding outside the loop matters. Verify the contract before documenting it.
