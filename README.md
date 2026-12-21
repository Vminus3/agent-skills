# Agent Skills

Central source for reusable development rules for AI coding agents.

## Skills

| Skill | Purpose |
| --- | --- |
| [Readable Code](.agents/skills/readable-code/SKILL.md) | Write and review code for first-time readers. Require concise public API docs covering every parameter. Before-and-after examples cover domain naming, call sites, visual grouping, control flow and tests. Supports TypeScript, Kotlin and Java. |
| [TypeScript Architecture](.agents/skills/typescript-architecture/SKILL.md) | Feature boundaries, Clean Architecture, dependency direction and incremental architectural changes. |

## Usage

Install the Git package as a development dependency. Pin an actual released tag or full commit SHA (rather than main) and commit the generated lockfile.

```bash
npm install --save-dev "git+https://github.com/Vminus3/agent-skills.git#<commit-or-tag>"
```

Add scripts in the consuming project's package.json, selecting the skills needed by that project:

```json
{
  "scripts": {
    "skills:sync": "agent-skills sync readable-code typescript-architecture",
    "skills:check": "agent-skills check readable-code typescript-architecture"
  }
}
```

Run `npm run skills:sync` explicitly after installing/updating the package and commit the local copies under `.agents/skills/` together with the package and lockfile. This command replaces the selected package-owned directories, including obsolete files; do not make local edits inside those directories. Other skills are not touched. The installation itself does not modify the consuming repository.

Reference the local SKILL.md files in AGENTS.md so agents can read them before npm installation. Run `npm run skills:check` after `npm ci` in CI; the check fails on missing, changed or extra files in selected skills without writing anything.

## Versioning

Use SemVer, a pinned Git commit or release tag, and the lockfile. Review consumer upgrades through pull requests. Releases are created manually. The package is marked private to prevent accidental npm registry publication; the GitHub repository is public.

## Development

Requires Node.js 22.18 or newer. Run `npm ci`, `npm run check`, `npm test` and `npm pack --dry-run` to validate changes. The Git dependency builds its CLI from TypeScript with the prepare lifecycle; compiled output is not tracked.

## Deutsch

Dieses Repository dient als zentrale Quelle. Installiere das Git-Paket mit einer festen Revision als Entwicklungsabhängigkeit. Führe `npm run skills:sync` nach einer Aktualisierung aus und committe die lokalen Kopien zusammen mit package.json und Lockfile. CI prüft die Kopien mit `npm run skills:check`. Die lokalen Skills bleiben für Agenten auch ohne npm-Installation verfügbar. Releases werden manuell erstellt.
