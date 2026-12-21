# Final readability review

Read the diff once as a developer encountering this behavior for the first time.

## First impression

- Can I explain the purpose and trace the main path from top to bottom?
- Can I find the business rule and see where a future change belongs?

## Mental effort

- Which values, states and definitions must I remember or look up?
- Would naming an intermediate result or simplifying a negation help?

## Naming and intent

- Do names match the domain and the guarantees the code actually provides?
- Can I explain each call, including flags and units, without opening its declaration?

## Public API documentation

- Does every public function have accurate documentation, directly or through a complete inherited contract?
- Can one short sentence convey its purpose?
- Does each parameter, including optional ones, have a meaningful description with relevant units and constraints?
- Do return and exception details add information callers need?
- Have examples, cross-references, redundant tags and obvious wording been removed?

## Structure

- Do visual groups reflect meaningful steps at a consistent level of detail?
- Which helpers let me skip details? Would inlining any reveal a fragmented rule?

## Predictability

- Can I see mutations, external calls, execution order and failure paths?
- Are important constraints documented and observable behaviors covered by clear tests?

## Final decision

Fix material issues within scope. Leave clear code alone. Preserve correctness, security, performance requirements and architectural boundaries. Run required checks and report exceptions and verification gaps.
