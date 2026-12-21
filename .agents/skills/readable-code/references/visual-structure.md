# Visual structure

Group statements by purpose. Keep declarations near first use and give each meaningful action its own statement. Use project formatting and whitespace to mark changes of purpose. Avoid decorative dividers and comments that repeat the next line.

## Before

```typescript
const order = await loadOrder(id);
const customer = await loadCustomer(order.customerId);
const discount = calculateDiscount(customer, order);
const amountDue = order.total - discount;
await charge(amountDue);
await markPaid(id);
```

## After

```typescript
const order = await loadOrder(id);
const customer = await loadCustomer(order.customerId);

const discount = calculateDiscount(customer, order);
const amountDue = order.total - discount;

await charge(amountDue);
await markPaid(id);
```

## Why and when

Spacing separates reads, calculation and writes without changing their order. A blank line after every statement would erase those groups.
