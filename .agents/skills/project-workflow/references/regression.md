# Fehler eingrenzen

- Halte die relevante Umgebung und die kleinste reproduzierbare Eingabe fest. Grenze den Fehler im zuständigen Modul mit lokalen Testdaten und simulierten externen Antworten ein. Vermeide produktive Schreibzugriffe.
- Prüfe bei gleichem Ausgangszustand auch einen benachbarten Fall, dessen Verhalten erhalten bleiben muss. Melde unabhängige Befunde getrennt.
- Bei sporadischen Fehlern vergleiche erfolgreiche und fehlgeschlagene Läufe. Ein einzelner erfolgreicher Lauf reicht als Nachweis nicht aus.
