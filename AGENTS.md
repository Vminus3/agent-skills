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

## Merge und interne Skill-Updates

Die zum jeweiligen Auftrag gehörenden PRs in Vminus3/agent-skills nach abgeschlossener Umsetzung und erfolgreichen Pflichtprüfungen des aktuellen Stands direkt ohne erneute Rückfrage mergen. Branchschutz und erforderliche Reviews beachten.

Nach erfolgreichem Merge keine Branches manuell löschen. Die automatische Branch-Bereinigung übernimmt GitHub, sofern aktiviert. Ein verbliebener Branch ist kein Blocker für den Ticketabschluss; keine gesonderte Löschfreigabe einholen.

Nach jedem Merge einer Paketaktualisierung im selben Auftrag alle eigenen Repositories von Vminus3 ermitteln, die agent-skills verwenden. Auch private Projekte und andere Einbindungsarten als npm berücksichtigen. Reine Repository-Dokumentation löst keine Verteilung aus.

- Alle Verbraucher auf denselben geprüften Merge-Commit fixieren. Pro Repository vom aktuellen main ausgehen und die neue Revision, zugehörige Lockdateien, CI-Verweise, dokumentierte Pins und synchronisierten Skill-Dateien zusammen direkt auf main committen. Für diese Updates sind weder Branch noch PR noch erneute Freigabe nötig. Andere Projektänderungen getrennt nach dem regulären Ablauf behandeln.
- Das jeweilige Projektverfahren verwenden. Bei npm die Entwicklungsabhängigkeit aktualisieren, bei Bedarf die Skill-Auswahl ergänzen, das Lockfile mit npm erzeugen und npm ci, skills:sync und skills:check ausführen. Bei Python-Projekten mit skills.lock.toml die Revision und den CI-Checkout gemeinsam aktualisieren und das lokale Sync- und Prüfskript verwenden.
- Fremde Änderungen und nicht verwaltete Skills erhalten. Projektprüfungen ausführen, GitHub-Stand und CI je Repository kontrollieren. Bei gesperrtem Direktzugriff einen PR verwenden und nach erfolgreichen Pflichtprüfungen und erforderlichen Reviews direkt mergen. Blocker einzeln melden und alle übrigen Updates fortsetzen.
