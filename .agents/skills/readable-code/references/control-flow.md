# Control flow
Prefer early exits for invalid inputs and exceptional cases. For simple predicates, return the expression directly: `return pr.isOpen && pr.isApproved;`. Name complex predicates. Prefer loops over long transformation chains when state or branching becomes difficult to follow. Preserve evaluation order and short-circuit semantics.
