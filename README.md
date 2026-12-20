# Agent Skills

Central source for reusable development rules for AI coding agents.

## Skills

| Skill | Purpose |
| --- | --- |
| [Readable Code](.agents/skills/readable-code/SKILL.md) | Human-readable implementations, naming, complexity, testing and focused reviews. Supports TypeScript, Kotlin and Java. |
| [TypeScript Architecture](.agents/skills/typescript-architecture/SKILL.md) | Feature boundaries, Clean Architecture, dependency direction and incremental architectural changes. |

## Usage

Copy the complete required skill directories from `.agents/skills/` into the target repository's `.agents/skills/`. Keep the `SKILL.md`, references, agents metadata and assets together.

Reference the required skills in the target repository's `AGENTS.md`. Agents should read the main instructions and load supporting references only when relevant.

## Versioning

Use a specific source commit or release tag when distributing skills. Record the source revision in consuming projects. Review upgrades in pull requests instead of silently consuming changes from main. Releases are created manually.

## Deutsch

Dieses Repository dient als zentrale Quelle für wiederverwendbare Entwicklungsregeln. Kopiere benötigte Skill-Verzeichnisse vollständig in das jeweilige Zielprojekt, referenziere sie in dessen AGENTS.md und halte die Quellrevision fest. Aktualisierungen erfolgen kontrolliert über Pull Requests. Releases werden manuell erstellt.
