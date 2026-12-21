# Complexity

Review nesting, branching, hidden state and the number of concepts a reader must track. Use thresholds in SKILL.md as prompts, not gates. Cognitive and cyclomatic complexity are distinct metrics; use configured analyzers for actual measurements. Do not add tooling without authorization.

Count the definitions a reader needs to visit to reconstruct one decision. Inline trivial private helpers when their names hide the rule.

## Before

```typescript
const ownsProject = () => user.id === project.ownerId;
const isAdmin = () => user.role === 'admin';
const hasAccess = () => ownsProject() || isAdmin();
return hasAccess() && !project.isArchived;
```

## After

```typescript
const isOwner = user.id === project.ownerId;
const isAdmin = user.role === 'admin';

return (isOwner || isAdmin) && !project.isArchived;
```

## Why and when

Both eligibility checks and the archive restriction fit together. This assumes ordinary data fields. Preserve lazy evaluation for expensive or observable reads and keep shared authorization policies centralized.
