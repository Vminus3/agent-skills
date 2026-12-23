# Agent instructions

- Keep each reusable skill in its own directory under `.agents/skills/`.
- Preserve skill names, metadata and referenced assets; keep the main SKILL.md concise and supporting references focused.
- Use progressive disclosure: load only relevant references.
- Keep changes scoped to the requested skill. Update README.md when adding, removing or materially changing a skill.
- Validate YAML frontmatter, referenced local files and changed documentation before completing work.
- Use meaningful, thematic commits. Run required checks after completing the changes.
- GitHub Releases erstellt ausschließlich der Auftraggeber.
- Maintain the npm package and synchronization CLI in TypeScript. Keep runtime dependencies empty and compiled output outside Git. Run `npm ci`, `npm run check`, `npm test` and verify the npm package contents after changes.
- Increment the package version for each releasable increment using SemVer. Pin consumer Git dependencies to an explicit commit or manually created release tag; never move existing tags. Das Paket ist ausschließlich eine Entwicklungsabhängigkeit.

## Interne Skill-Updates

Nach jeder in main integrierten Paketaktualisierung im selben Auftrag auch Vminus3/pv-dachplaner und Vminus3/github-mcp-server aktualisieren. Reine Änderungen der Repository-Dokumentation lösen kein Update aus.

- Beide Projekte auf denselben geprüften Paket-Commit fixieren. Jeweils vom aktuellen main ausgehen, in package.json die Auswahllisten von skills:sync und skills:check um neu benötigte Workflow-Skills ergänzen, das Lockfile mit npm erzeugen, npm ci, skills:sync, skills:check und die Projektprüfungen ausführen.
- Für reine Aktualisierungen von @vminus3/agent-skills gilt abweichend vom allgemeinen PR-Ablauf in project-workflow die Freigabe zum direkten Commit auf main ohne eigenen Branch oder PR. Den Diff auf Paketverweis, Skill-Auswahl, Lockfile und synchronisierte Skill-Dateien begrenzen. Den Stand auf GitHub und die CI prüfen.
- Bei weiteren Projektänderungen den regulären PR-Ablauf nutzen. Branchschutz respektieren, fremde Änderungen erhalten und bei gesperrtem Direktzugriff einen PR verwenden.
