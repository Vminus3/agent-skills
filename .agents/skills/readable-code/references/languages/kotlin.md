# Kotlin

Use idiomatic null safety, immutable `val` by default, meaningful data/sealed classes and exhaustive `when` where useful. Avoid `!!` and nested scope functions that obscure receivers. Use explicit return types at public boundaries according to project conventions. Keep coroutine cancellation and structured concurrency intact.

Use named arguments for opaque values when calling Kotlin functions.

## Before

```kotlin
scheduleRetry(3, 500, true)
```

## After

```kotlin
scheduleRetry(maxAttempts = 3, delayMs = 500, useJitter = true)
```

## Why and when

The units and flag are visible at the call. For Java methods, use meaningful local names because Kotlin cannot supply named arguments.
