# Abstractions

Prefer concrete solutions to speculative generalization. Introduce abstractions when they express a stable domain concept, isolate a real dependency or eliminate meaningful repeated knowledge. Similar syntax alone does not justify sharing code. Preserve architectural boundaries.

Extract when the name lets readers safely skip details. Check whether two similar rules would change for the same reason.

## Before

```typescript
const isEligible = (age: number) => age >= 18;
const canVote = isEligible(age);
const qualifiesForAdultFare = isEligible(age);
```

## After

```typescript
const canVote = age >= minimumVotingAge;
const qualifiesForAdultFare = age >= adultFareAge;
```

## Why and when

Assume both thresholds currently equal 18. A fare change should have one obvious edit point. Share a threshold when one policy really governs both decisions.
