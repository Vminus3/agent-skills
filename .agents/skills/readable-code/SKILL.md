---
name: readable-code
description: Write, modify, refactor and review source code for human comprehension. Apply to implementation, bug fixes, tests and code reviews across languages, especially TypeScript, Kotlin and Java.
---
# Readable Code
Optimize for human comprehension, not brevity, cleverness or theoretical elegance.

## Human readability principles

Optimize for the time a developer unfamiliar with the implementation needs to understand and safely change it.

- Show the purpose and primary flow from top to bottom. Keep related logic close and group steps visually.
- Minimize what readers must remember or look up. Extract details they can safely skip and inline helpers that fragment one rule.
- Name domain concepts and meaningful intermediate results. Prefer positive conditions and avoid double negatives.
- Make calls understandable without opening declarations. Keep mutations, failure paths and execution order predictable.

## Workflow
1. Read applicable AGENTS.md, architecture rules and nearby code. Identify behavior and scope; resolve consequential ambiguity before implementing.
2. Choose the simplest correct implementation. Preserve behavior unless the task requires a change. Do not refactor unrelated code.
3. Apply the rules below while writing code. Load only relevant references; use the language reference for the language being edited.
4. Review the final diff once for readability, correctness and scope. Fix actionable issues. Run project-required checks at the end of the work, not after every commit unless project rules require it. Report unrun checks and material exceptions.

## Rules
- Use domain vocabulary and descriptive names. Avoid unexplained abbreviations, generic names and misleading types. Boolean names should express predicates.
- Give functions one coherent responsibility. Prefer explicit inputs, outputs and side effects. Extract helpers only when they clarify intent or remove meaningful duplication.
- Prefer straightforward control flow, guard clauses and early returns when clearer. Avoid nested ternaries, deeply nested branches and clever expression chains. Use direct boolean expressions when simpler.
- Name complex conditions and meaningful constants. Do not extract obvious literals or trivial expressions mechanically.
- Prefer existing abstractions and idiomatic language features. Apply KISS and YAGNI; avoid speculative interfaces, factories and generic frameworks. Do not force DRY across unrelated concepts.
- Use types to express domain constraints and absence. Avoid unsafe casts and suppressed checks. Follow project conventions for explicit types.
- Document every public function and method in the standard language format. Usually use one short sentence plus a meaningful description for every parameter, including optional ones. Omit obvious details, examples and cross-references. Apply references/comments.md when writing or reviewing public APIs.
- Explain why, invariants, tradeoffs and non-obvious constraints in comments; do not narrate code. Keep comments accurate.
- Make failures explicit and actionable. Preserve causes; never silently swallow unexpected errors. Do not expose secrets.
- Tests should describe behavior, use meaningful fixtures and clearly separate setup, action and assertion where useful. Avoid testing implementation details unnecessarily.
- Preserve security, correctness, performance requirements and architectural boundaries. Formatting follows existing project tooling.

## Review thresholds

First check whether readers can find, explain and change the rule. Use these numbers only as prompts.


| Metric | Target | Review at |
|---|---:|---:|
| Function lines | — | 40 |
| Parameters | 3 | 5 |
| Nesting depth | 2 | 4 |
| Cognitive complexity | 10 | 15 |
| Cyclomatic complexity | — | 10 |
| Line length | Project style | Project limit, otherwise over 120 |
| File lines | — | 400 |

Do not split coherent code, introduce wrappers or hide complexity merely to meet metrics. Use existing analyzers if available; never claim measured scores without measurement. Project-specific rules take precedence over these defaults.

## Reference routing
- Reading flow and layout: references/human-readability.md, references/visual-structure.md
- Naming: references/naming.md
- Functions and control flow: references/functions.md, references/control-flow.md
- Complexity and abstraction: references/complexity.md, references/abstractions.md
- Documentation and errors: references/comments.md, references/error-handling.md
- Tests and refactoring: references/testing.md, references/refactoring.md
- Final review: references/review-checklist.md
- Language: references/languages/typescript.md, references/languages/kotlin.md or references/languages/java.md.
