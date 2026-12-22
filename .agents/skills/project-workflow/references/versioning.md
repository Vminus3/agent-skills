# Versionierung

Pro eigenständig veröffentlichungsfähigem Inkrement einmal SemVer erhöhen. Keine eigene Version für Teilcommits, Untertickets desselben Inkrements, Nachbesserungen im offenen PR oder reine Agentenregeln.

- Aktuellen main inklusive Patches zugrunde legen. Versionsmetadaten und Lockfile abgleichen, Konflikte vor Merge klären.
- Fix und sonstige Änderungen ohne Feature erhöhen PATCH. Features auch bei gemischten Änderungen erhöhen MINOR. Inkompatible Änderungen erfordern bestätigtes MAJOR. Niedrigere Stellen nullen.
- CHANGELOG.md absteigend nach Version. Unreleased bei jeder neuen Version einschließlich PATCH mit Ticketbezügen übernehmen. Keine historischen Releases erfinden.
- Erst nach geprüftem Merge auf dem geprüften main-Commit vMAJOR.MINOR.PATCH taggen. Keine Tags überschreiben. PATCH erhält nur einen Tag. Bei MINOR/MAJOR auf das optionale manuelle GitHub Release hinweisen. Version, Tag und Blocker melden.
