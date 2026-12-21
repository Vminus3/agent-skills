# Complexity

Inspect branching, hidden state and how many definitions a reader visits for one decision. Treat these thresholds as review prompts. Distinguish cognitive from cyclomatic complexity. Do not add tooling without authorization.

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
