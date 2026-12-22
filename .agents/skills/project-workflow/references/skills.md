# Skill-Synchronisierung

Allgemeine Regeln ausschließlich in Vminus3/agent-skills pflegen. Die lokalen Kopien gelten für die im Projekt geprüfte Revision. Keine manuellen Änderungen in paketverwalteten Verzeichnissen.

@vminus3/agent-skills als Entwicklungsabhängigkeit auf einen konkreten Commit oder manuellen Release-Tag fixieren. npm-Lockfile generieren, npm ci, npm run skills:sync und npm run skills:check ausführen. Quellrevision in package.json und Lockfile mit den synchronisierten Verzeichnissen im selben PR committen. Andere lokale Skills erhalten.

CI prüft nach npm ci schreibgeschützt mit npm run skills:check. Keine automatische Aktualisierung bei Installation oder von main.
