---
name: project-workflow
description: Gemeinsame Arbeitsregeln für Repositories, deren AGENTS.md diesen Skill einbindet.
---
# Projektarbeit

Nenne pro Auftrag jeden tatsächlich gelesenen Skill einschließlich `project-workflow` genau einmal vor seiner ersten Anwendung. Gib kurz den konkreten Auslöser an. Bündle gleichzeitig aktivierte Skills.

Arbeite im angegebenen Repository auf Basis des genannten Branches, sonst des Standardbranches. Prüfe lokale Vorgaben, relevante Anforderungen, Issues, ADRs, Code und Tests gezielt. Projektregeln und ADRs haben Vorrang. Melde fehlenden Pflichtzugriff vor der betroffenen Arbeit.

## Ticketstart

Lies das Ticket zunächst nur zur Sichtung. Zeige Nummer und Titel, Ziel, konkreten Auftrag, Akzeptanzkriterien und relevante offene Punkte. Erfinde keine fehlenden Anforderungen.

Nenne am Ende das empfohlene Modell, die Reasoning-Stufe und einen kurzen Grund anhand von Umfang, offenen Fragen und Fehlerfolgen. Prüfe verfügbare Modelle und unterstützte Stufen, sofern die Umgebung sie nennt. Kennzeichne sonst die Verfügbarkeit als ungeprüft.

Beende danach die Antwort. Warte auf ein ausdrückliches Startsignal, damit der Auftraggeber vorher Modell oder Reasoning-Stufe wechseln kann. Bis dahin beginnen weder Planung noch Umsetzung oder Schreibzugriffe. Nach Freigabe mit dem gewählten Modell und der gewählten Stufe weiterarbeiten, ohne den Ticketstart zu wiederholen.

## Ticketumfang

Prüfe bei der Planung, vor der Umsetzung und bei neuen Anforderungen den [Ticketzuschnitt](references/github.md#ticketzuschnitt). Ein Umsetzungsticket hat genau ein eigenständig prüfbares und integrierbares Ergebnis. Halte den vereinbarten Umfang während der Arbeit stabil.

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

- Ausdrücklicher Prüfauftrag → [Codeprüfung](../code-review/SKILL.md), ausschließlich lesend.
- Codeänderung oder Review → [readable-code](../readable-code/SKILL.md).
- Vor Planung, Änderung oder Review von TS/TSX-Features, Fachlogik, Refactorings oder Architektur → [typescript-architecture](../typescript-architecture/SKILL.md). Reine Texte und Styles ohne Strukturänderung ausgenommen.
- Wesentliche offene Anforderung nach Quellenprüfung → [Anforderungen klären](references/requirements.md).
- Entwicklung oder technische Änderung → [Umsetzung](references/development.md).
- Umsetzung neuer oder erweiterter Funktionen nach dem Startsignal → [Feature-Entwicklung](references/feature-development.md).
- Tickets, Branches, Commits, PR oder Merge → [GitHub](references/github.md).
- Größere Arbeitspakete oder Wiederaufnahme → [Fortschritt](references/progress.md).
- Veröffentlichungsfähiges Inkrement, Changelog, Version oder Tag → [Versionierung](references/versioning.md).
- Paketverwaltete Skills aktualisieren → [Synchronisierung](references/skills.md).

Berichte knapp über Änderungen, betroffene IDs, PR, wesentliche Entscheidungen, tatsächliche und fehlende Prüfungen, Risiken und offene Punkte. Vollständigen Diff nur auf Anfrage.
