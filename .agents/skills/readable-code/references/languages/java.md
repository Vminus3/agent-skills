# Java

Use meaningful types, records for suitable immutable data and enums for closed alternatives. Prefer straightforward loops to complex stream pipelines. Use `var` only where the type is evident and conventions permit it. Avoid unnecessary Optional chains and preserve exception causes.

Make the rejection path obvious when a pipeline obscures the first failure.

## Before

```java
return orders.stream().filter(order -> !order.isPaid()).findFirst().isEmpty();
```

## After

```java
return orders.stream().allMatch(Order::isPaid);
```

## Why and when

The predicate states the rule directly. Both versions accept an empty list. Use a loop when you also need to report which order failed.
