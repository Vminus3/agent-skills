# Agent Skills

Central source for reusable development rules for AI coding agents.

## Skills

| Skill | Purpose |
| --- | --- |
| [Project Workflow](.agents/skills/project-workflow/SKILL.md) | Gemeinsame Entscheidungsregeln, aufgabenbezogene Abläufe und Skill-Auswahl mit kurzer Aktivierungsmeldung. |
| [Codeprüfung](.agents/skills/code-review/SKILL.md) | Prüft Änderungen nach Risiko und kennzeichnet unabhängige Reviews und Selbstprüfungen. |
| [Readable Code](.agents/skills/readable-code/SKILL.md) | Write and review code for first-time readers. Require concise public API docs covering every parameter. Read the matching language references for Python, TypeScript, Kotlin and Java when writing or reviewing code. Load other references only for unresolved decisions. |
| [TypeScript-Architektur](.agents/skills/typescript-architecture/SKILL.md) | Modulgrenzen und Abhängigkeiten anhand der Projektvorgaben prüfen. Profile für Clean Architecture und Feature-Sliced Design nur bei offenen Fragen laden. |

Epics verwenden den nativen GitHub-Typ `Epic` und einen Titel ohne `Epic:`-Präfix. Die [GitHub-Regeln](.agents/skills/project-workflow/references/github.md) trennen Typ, Hierarchie und Abhängigkeiten.

## Usage

Install the Git package as a development dependency. Pin an actual released tag or full commit SHA (rather than main) and commit the generated lockfile.

```bash
npm install --save-dev "git+https://github.com/Vminus3/agent-skills.git#<commit-or-tag>"
```

Add scripts in the consuming project's package.json, selecting the skills needed by that project:

```json
{
  "scripts": {
    "skills:sync": "agent-skills sync project-workflow readable-code typescript-architecture code-review",
    "skills:check": "agent-skills check project-workflow readable-code typescript-architecture code-review"
  }
}
```

Run `npm run skills:sync` explicitly after installing/updating the package and commit the local copies under `.agents/skills/` together with the package and lockfile. This command replaces the selected package-owned directories, including obsolete files; do not make local edits inside those directories. Other skills are not touched. The installation itself does not modify the consuming repository.

Reference the local SKILL.md files in AGENTS.md so agents can read them before npm installation. Run `npm run skills:check` after `npm ci` in CI; the check fails on missing, changed or extra files in selected skills without writing anything.

## Shared project rules

Bei Fehlerkorrekturen dokumentiert der Agent den Vorher-Nachher-Vergleich oder benennt fehlende Nachweise. Nur komplexe Fälle erfordern die [Vertiefung zur Fehlereingrenzung](.agents/skills/project-workflow/references/regression.md).

Der [Ticketzuschnitt](.agents/skills/project-workflow/references/github.md#ticketzuschnitt) begrenzt jedes Umsetzungsticket auf ein eigenständig prüfbares und integrierbares Ergebnis. Größere Vorhaben werden vor dem Start aufgeteilt. Neue Anforderungen erhalten eigene Folgetickets.

Bei wesentlichen offenen Anforderungen bietet der Workflow eine kurze [Anleitung zur Klärung und Ticketvorlage](.agents/skills/project-workflow/references/requirements.md). Jedes neue Ticket beschreibt das Ziel kurz und verständlich in mindestens zwei vollständigen Sätzen. Tickets mit konkreten offenen Auftraggeberfragen erhalten gemäß [GitHub-Regeln](.agents/skills/project-workflow/references/github.md) das Label `question` bis zur vollständigen Klärung.

Bei Ticketaufträgen zeigt der gemeinsame Workflow zuerst Ziel, Auftrag und Akzeptanzkriterien. Die Modell- und Reasoning-Empfehlung steht am Ende. Die Bearbeitung beginnt nach dem Startsignal.

Maintain common rules only in `.agents/skills/project-workflow/` here. Consumers keep their repository name, uppercase commit prefix, project constraints and a mandatory link to the local `.agents/skills/project-workflow/SKILL.md` in AGENTS.md. Für diesen Ablauf alle vier Skills gemeinsam installieren. Its references are mandatory only for the actions listed in the entry file.

Nach der Integration einer Paketänderung werden alle eigenen Repositories von Vminus3 mit eingebundenen Skills im selben Auftrag aktualisiert. Für reine Skill-Updates gilt die [Direktfreigabe in AGENTS.md](AGENTS.md#merge-und-interne-skill-updates). Die Updates erfolgen direkt auf main mit dem jeweiligen Projektverfahren. Die CI prüft die lokalen Kopien gegen die festgelegte Revision.

Bei Funktionsentwicklung ergänzt eine eigene Referenz den gemeinsamen Ablauf vom Auftrag bis zum geprüften PR.

Bei vorhandener CI werden vollständige automatisierte Projektprüfungen ausschließlich dort ausgeführt. Lokale Prüfungen bleiben gezielten Entwicklungs- und Fehlernachweisen sowie nicht durch CI abdeckbaren Pflichtprüfungen vorbehalten. Ohne CI sind die vollständigen Prüfungen lokal erforderlich. Siehe [Umsetzungsregeln](.agents/skills/project-workflow/references/development.md).

## Versioning

Use SemVer, a pinned Git commit or release tag, and the lockfile. Releases are created manually. The package is marked private to prevent accidental npm registry publication; the GitHub repository is public.

## Development

Requires Node.js 22.18 or newer. Run `npm ci`, `npm run check`, `npm test` and `npm pack --dry-run` to validate changes. The Git dependency builds its CLI from TypeScript with the prepare lifecycle; compiled output is not tracked.

## Deutsch

Dieses Repository dient als zentrale Quelle. Installiere das Git-Paket mit einer festen Revision als Entwicklungsabhängigkeit. Führe `npm run skills:sync` nach einer Aktualisierung aus und committe die lokalen Kopien zusammen mit package.json und Lockfile. CI prüft die Kopien mit `npm run skills:check`. Die lokalen Skills bleiben für Agenten auch ohne npm-Installation verfügbar. Releases werden manuell erstellt.
