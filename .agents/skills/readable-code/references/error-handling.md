# Error handling

Validate at trust boundaries. Distinguish expected domain failures from unexpected failures. Preserve original causes and useful context without leaking credentials. Avoid broad catches that hide errors. Follow existing error contracts.

Show which operation failed and retain diagnostic context at the layer responsible for translation.

## Before

```typescript
try {
  return await fetchRates();
} catch {
  throw new Error('Failed');
}
```

## After

```typescript
try {
  return await fetchRates();
} catch (cause) {
  throw new Error('Could not load exchange rates', { cause });
}
```

## Why and when

The message identifies the operation. Wrap only when the error contract permits it. Keep raw causes out of public responses.
