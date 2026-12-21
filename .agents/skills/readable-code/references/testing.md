# Tests

Name tests by observable behavior and condition. Use Arrange–Act–Assert when useful. Prefer deterministic fixtures and focused assertions; multiple assertions are fine for one behavior. Avoid excessive mocking and hidden fixture state. Follow existing test framework and project TDD rules.

Make the deciding input and the expected outcome visible together.

## Before

```typescript
it('checks access', () => {
  expect(canEdit(admin, projectFixture())).toBe(false);
});
```

## After

```typescript
it('denies admins edit access to archived projects', () => {
  const project = projectFixture({ isArchived: true });

  const allowed = canEdit(admin, project);

  expect(allowed).toBe(false);
});
```

## Why and when

Here the fixture previously defaulted to archived. Stating the condition protects the test from unrelated default changes. Keep simple assertions inline when already clear.
