# Human readability

Read the main path as a sequence of domain actions. Keep calculations at a consistent level of detail. Name intermediate results that readers would otherwise have to remember. Make the order of writes and external calls visible.

## Before

```typescript
const amount = Math.max(0, sumItems(order.items) - order.discount + order.shipping);
await charge(amount);
```

## After

```typescript
const subtotal = sumItems(order.items);
const discountedTotal = subtotal - order.discount;
const amountDue = Math.max(0, discountedTotal + order.shipping);

await charge(amountDue);
```

## Why and when

A reader can locate the discount and see that shipping is added before the minimum is applied. Keep a simple expression inline if its intermediate values have no useful names.
