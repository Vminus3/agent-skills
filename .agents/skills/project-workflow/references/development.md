# Umsetzung

- Kläre Ziel, Umfang, Ablauf, Daten, Grenzfälle und beobachtbare Akzeptanzkriterien. Frage nur nach fehlenden entscheidenden Angaben. Nutze bei Abstimmungs- oder Nachverfolgungsbedarf ein Issue.
- Bei Fehlern Reproduktion, Ist und Soll festhalten. Prüfe vorhandene Kriterien, Code und Tests. Erfrage fehlende Reproduktionsdaten gezielt. Korrigiere die Ursache, ergänze fehlende Kriterien und einen automatisierbaren Regressionstest, soweit möglich.
- Bestehende Komponenten wiederverwenden. Migrationen auf betroffene Module begrenzen. Fachfremde Fehler melden, vorhandene Tickets prüfen und vor neuer Ticketanlage fragen.
- Anwendung, Worker, Skripte und Tests ausschließlich in TypeScript. Keine JS/MJS/CJS-Quellen oder generierten Artefakte einchecken. Strict Mode auch für Tests, präzise Schnittstellen und Parameter, externe Daten ab unknown validieren.
- Abhängigkeiten mit npm und generiertem package-lock.json gemeinsam pflegen. Projektprüfungen nach dem Arbeitsblock bündeln, Zwischenprüfungen nur bei Bedarf. CI für den aktuellen Commit prüfen.

## Review

Schätze das Risiko vorab und am fertigen Diff ein. Nur bei eindeutig folgenarmen Änderungen ohne ausdrücklichen Review-Wunsch genügt die Standardprüfung. Sonst [Codeprüfung](../../code-review/SKILL.md) anwenden, bei hohem Risiko oder ausdrücklichem Wunsch unabhängig.

Nach dem Review bewertet der Hauptagent die Befunde. Nur im Umsetzungsauftrag bestätigte Probleme im selben PR korrigieren. Prüfe Änderungen und betroffene Pfade gezielt erneut, bei Sicherheitsänderungen unabhängig. Übernimm gültige Nachweise für unveränderte Teile.
