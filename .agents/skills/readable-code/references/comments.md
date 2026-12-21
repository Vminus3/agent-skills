# Comments

## Public API documentation

Document every exported or public function, public constructor, interface method, abstract or static public method and public getter or setter. Fully inherited documentation suffices for an override only if it still describes the complete contract. Document protected, private and local helpers or anonymous callbacks only when their behavior or constraints are hard to understand.

- Use JSDoc for TypeScript, KDoc for Kotlin and Javadoc for Java. Use English unless the project follows another language convention.
- Describe observable behavior in one short sentence whenever possible.
- Give every parameter its own `@param` description, including optional parameters. State its purpose and relevant units or constraints. Avoid repeating names, types and visible defaults.
- Add `@returns` or `@return` only when the signature and summary leave the result unclear.
- Use `@throws` only for exceptions callers need to handle as part of the public contract.
- Omit implementation details, obvious notes, usage examples and cross-references. Exclude `@see`, `@example`, `@author`, `@since` and `@version`.
- Update documentation with the implementation. Remove words that add no meaning.

## Implementation comments

Document reasons, invariants, units, security assumptions and external contracts. Avoid comments that merely repeat code. Update stale comments alongside changes.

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
