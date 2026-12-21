---
name: readable-code
description: Write, modify, refactor and review source code for human comprehension. Apply to implementation, bug fixes, tests and code reviews across languages, especially TypeScript, Kotlin and Java.
---
# Readable Code

Help a developer unfamiliar with the code understand and safely change it.

## Context management

Use this file alone by default. Open a reference only to resolve a specific decision the rules below leave open. A matching topic, language or workflow step alone never triggers a read. Never preload the collection or reread material already in context.

## Scope

Read applicable AGENTS.md, architecture rules and nearby code. Resolve consequential ambiguity before implementing. Choose the simplest correct change. Preserve unrelated behavior, security, performance and architectural boundaries. Follow project conventions and formatting tools.

## Readability

- Show the main path top to bottom. Group related steps visually and keep mutations, external calls and failure paths visible.
- Use precise domain names, positive predicates and clear units. Name complex conditions, meaningful constants and intermediate results that reduce mental effort.
- Give each function one responsibility. Make inputs, outputs and calls understandable without opening declarations. Extract helpers when readers can skip details or when they remove shared business logic. Keep a single rule together.
- Prefer direct boolean expressions and clear guards. Avoid double negatives, deep nesting, nested ternaries and opaque chains.
- Reuse fitting abstractions. Avoid speculative frameworks and sharing code across unrelated concepts.
- Express constraints and absence through types. Avoid unsafe casts and suppressed checks.
- Preserve error causes and useful context. Never swallow unexpected failures or expose secrets.
- Test observable behavior with clear fixtures and focused assertions.

## Documentation

Document every public or exported function, method, constructor and accessor using the language's standard format. Usually write one short sentence plus a meaningful `@param` for every parameter, including optional ones. Include relevant units and constraints. Add return or exception details only when callers need them. Omit obvious details, examples, cross-references and metadata tags.

Keep comments current. Explain reasons, invariants and tradeoffs without narrating the code.

## Final review

Review the diff once. Can a new reader locate the rule, trace effects and understand each call? Check public documentation against every signature, verify behavior and scope, and fix material issues. Run required checks at the end unless project rules require earlier checks. Report verification gaps and material exceptions.

## Optional references

- Reading order and layout: references/human-readability.md, references/visual-structure.md
- Names and signatures: references/naming.md, references/functions.md
- Branching and metrics: references/control-flow.md, references/complexity.md
- Shared logic and safe changes: references/abstractions.md, references/refactoring.md
- API conventions and errors: references/comments.md, references/error-handling.md
- Test design and deeper review: references/testing.md, references/review-checklist.md
- Language idioms: references/languages/typescript.md, references/languages/kotlin.md, references/languages/java.md
