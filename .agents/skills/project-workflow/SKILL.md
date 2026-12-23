---
name: project-workflow
description: Gemeinsame Arbeitsregeln für Repositories, deren AGENTS.md diesen Skill einbindet.
---
# Projektarbeit

Arbeite im angegebenen Repository auf Basis des genannten Branches, sonst des Standardbranches. Prüfe lokale Vorgaben, relevante Anforderungen, Issues, ADRs, Code und Tests gezielt. Projektregeln und ADRs haben Vorrang. Melde fehlenden Pflichtzugriff vor der betroffenen Arbeit.

## Ticketstart

Zeige nach kurzer Sichtung und vor der Umsetzung in einer Zeile das empfohlene Modell, die Reasoning-Stufe und den Grund. Berücksichtige Umfang, offene Fragen und Fehlerfolgen. Prüfe verfügbare Modelle und unterstützte Stufen, sofern die Umgebung sie nennt. Kennzeichne sonst die Verfügbarkeit als ungeprüft. Arbeite direkt weiter. Wechsle das Modell nur auf Wunsch.

## Entscheidungen

| Situation | Vorgehen |
| --- | --- |
| Klarer Auftrag, reversible Technik, Tests, kleine UI-Details innerhalb bestehender Muster | Selbst entscheiden und umsetzen. |
| Offene Fachregel, wesentliche Bedienung, Architektur, Kompatibilität oder Umfang | Erst vorhandene Quellen prüfen, dann offene Entscheidungen gebündelt mit Empfehlung klären. Unabhängige Arbeit fortsetzen. |
| Berechtigungen, Mehrkosten, destruktive Eingriffe, Breaking Changes, Merge oder Produktion | Ausdrückliche Freigabe für die jeweilige Aktion erforderlich. GitHub Releases erstellt ausschließlich der Auftraggeber. |

Bei `skip` offene Detailfragen im vereinbarten Rahmen entscheiden und im PR und Abschluss begründen. Freigabegrenzen bleiben bestehen.

## Kontext

Nutze gezielte Ausschnitte und vorhandene Ergebnisse. Vermeide unnötige Logs, Rohdaten, generierte Dateien, Abhängigkeiten und Wiederholungen. Recherche und Unteragenten nur bei konkretem Mehrwert.

Lies die folgenden lokalen Dateien einmal vor der jeweiligen Tätigkeit. Lade keine anderen Referenzen auf Vorrat.

- Codeänderung oder Review → [readable-code](../readable-code/SKILL.md).
- Vor Planung, Änderung oder Review von TS/TSX-Features, Fachlogik, Refactorings oder Architektur → [typescript-architecture](../typescript-architecture/SKILL.md). Reine Texte und Styles ohne Strukturänderung ausgenommen.
- Entwicklung oder technische Änderung → [Umsetzung](references/development.md).
- Tickets, Branches, Commits, PR oder Merge → [GitHub](references/github.md).
- Größere Arbeitspakete oder Wiederaufnahme → [Fortschritt](references/progress.md).
- Veröffentlichungsfähiges Inkrement, Changelog, Version oder Tag → [Versionierung](references/versioning.md).
- Paketverwaltete Skills aktualisieren → [Synchronisierung](references/skills.md).

Berichte knapp über Änderungen, betroffene IDs, PR, wesentliche Entscheidungen, tatsächliche und fehlende Prüfungen, Risiken und offene Punkte. Vollständigen Diff nur auf Anfrage.
