# Umsetzung

- Kläre Ziel, Umfang, Ablauf, Daten, Grenzfälle und beobachtbare Akzeptanzkriterien. Frage nur nach fehlenden entscheidenden Angaben. Nutze bei Abstimmungs- oder Nachverfolgungsbedarf ein Issue.
- Bei Fehlern Reproduktion, Ist und Soll festhalten. Prüfe vorhandene Kriterien, Code und Tests. Erfrage fehlende Reproduktionsdaten gezielt. Korrigiere die Ursache, ergänze fehlende Kriterien und einen automatisierbaren Regressionstest, soweit möglich.
- Bestehende Komponenten wiederverwenden. Migrationen auf betroffene Module begrenzen. Fachfremde Fehler melden, vorhandene Tickets prüfen und vor neuer Ticketanlage fragen.
- Anwendung, Worker, Skripte und Tests ausschließlich in TypeScript. Keine JS/MJS/CJS-Quellen oder generierten Artefakte einchecken. Strict Mode auch für Tests, präzise Schnittstellen und Parameter, externe Daten ab unknown validieren.
- Abhängigkeiten mit npm und generiertem package-lock.json gemeinsam pflegen. Projektprüfungen nach dem Arbeitsblock bündeln, Zwischenprüfungen nur bei Bedarf. CI für den aktuellen Commit prüfen.
