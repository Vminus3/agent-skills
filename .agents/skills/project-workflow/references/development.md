# Umsetzung

Prüfe den [Ticketzuschnitt](github.md#ticketzuschnitt) vor der ersten Änderung und bei jeder Erweiterung des Auftrags.

- Kläre Ziel, Umfang, Ablauf, Daten, Grenzfälle und beobachtbare Akzeptanzkriterien. Frage nur nach fehlenden entscheidenden Angaben. Nutze bei Abstimmungs- oder Nachverfolgungsbedarf ein Issue.
- Bei Fehlern Ist und Soll anhand von Ticket, Anforderungen und Tests klären. Fehlende Kriterien ergänzen. Prüfe möglichst vor der Korrektur, dass ein vorhandener oder neuer Regressionstest genau an der gemeldeten Abweichung scheitert. Behebe die Ursache und wiederhole denselben Test. Berichte Ausgangsstand, Abweichung und Ergebnis. Fehlt der Nachweis, nenne Belege, Unsicherheit und manuelle Prüfschritte mit erwartetem Ergebnis. Nur bei komplexen Fehlern [Fehler eingrenzen](regression.md) lesen.
- Bestehende Komponenten wiederverwenden. Migrationen auf betroffene Module begrenzen. Fachfremde Fehler melden, vorhandene Tickets prüfen und vor neuer Ticketanlage fragen.
- Anwendung, Worker, Skripte und Tests ausschließlich in TypeScript. Keine JS/MJS/CJS-Quellen oder generierten Artefakte einchecken. Strict Mode auch für Tests, präzise Schnittstellen und Parameter, externe Daten ab unknown validieren.
- Abhängigkeiten mit npm und generiertem package-lock.json gemeinsam pflegen.
- Ist CI vorhanden, führt sie die vollständigen automatisierten Projektprüfungen (Tests, Build, Lint, Typprüfung und weitere standardisierte Pflichtprüfungen) für den aktuellen Commit aus. Das vollständige Prüfpaket nicht zusätzlich lokal starten; gezielte lokale Prüfungen nur bei konkretem Entwicklungs- oder Fehleranalysebedarf beziehungsweise für Nachweise, die die CI nicht abdeckt. Nach Korrekturen die CI des neuen Commits prüfen, betroffene lokale Tests nur bei Bedarf wiederholen. Vor Merge müssen alle vorgeschriebenen CI-Prüfungen des aktuellen Heads erfolgreich sein. Fehlende, nicht laufende oder fehlerhafte CI-Prüfungen ausdrücklich als offen melden, niemals als bestanden werten.
- Ist keine CI vorhanden, alle vorgeschriebenen automatisierten Projektprüfungen lokal nach Abschluss des Arbeitsblocks ausführen. Verpflichtende Integrations-, Sicherheits- und Zielhost-Abnahmen, die nicht in CI ausführbar sind, bleiben in beiden Fällen erforderlich.

## Review

Schätze das Risiko vorab und am fertigen Diff ein. Nur bei eindeutig folgenarmen Änderungen ohne ausdrücklichen Review-Wunsch genügt die Standardprüfung. Sonst [Codeprüfung](../../code-review/SKILL.md) anwenden, bei hohem Risiko oder ausdrücklichem Wunsch unabhängig.

Nach dem Review bewertet der Hauptagent die Befunde. Nur im Umsetzungsauftrag bestätigte Probleme im selben PR korrigieren. Prüfe Änderungen und betroffene Pfade gezielt erneut, bei Sicherheitsänderungen unabhängig. Übernimm gültige Nachweise für unveränderte Teile.
