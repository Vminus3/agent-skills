# Risiko nach Fehlerfolgen

- **2 · Unabhängig** bei Sicherheit, Berechtigungen, Freigabegrenzen, fachlichen Berechnungen, Migrationen, Datenverlust, destruktiven oder extern schreibenden Vorgängen, kritischer Parallelität, Änderungen bestehender externer Verträge und Änderungen an Architekturgrenzen oder deren Prüfungen. Ebenso bei produktiver Infrastruktur, neuen Frameworks, großen Versionssprüngen von Laufzeitabhängigkeiten, schwer abschätzbaren Seiteneffekten, wiederholt gescheiterten Korrekturen oder ausdrücklichem Wunsch.
- **1 · Strukturierte Selbstprüfung** bei sonstigen Verhaltensänderungen, öffentlichen Funktionen, kleineren Aktualisierungen von Laufzeitabhängigkeiten, lokalen Refactorings, fachlich relevanten Tests, neuen Skills und geänderten Arbeitsabläufen.
- **0 · Standardprüfung** bei eindeutig folgenarmen Änderungen an Text, Formatierung, Darstellung oder lokalen Namen sowie reiner Übernahme geprüfter Skill-Versionen.

Bei gemischten Änderungen zählt die höchste Stufe. Die Zahl der Zeilen entscheidet nicht.
