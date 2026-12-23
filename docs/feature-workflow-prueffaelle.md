# Prüffälle für den Feature-Ablauf

Die beiden Fälle sind Trockenläufe mit erwarteten Nachweisen. Sie dienen als Lesetest für die Anleitung.

## PV-Dachplaner · Freie Dachfläche anzeigen

1. Ticket vorstellen, Modell empfehlen und auf das Startsignal warten. Die einschlägige Anforderungs-ID anhand von ANFORDERUNGEN.md ermitteln oder eine fehlende Zuordnung offenlegen.
2. Zuständiges Planungsmodul und Oberfläche prüfen. Die Anzeige aus vorhandener Geometrie ableiten. Vorhandenes Projektformat beibehalten, sofern das Ticket keine Änderung vorsieht.
3. Im Test die erwartete Restfläche für eine bekannte Geometrie vergleichen. Im Browser prüfen, ob die Anzeige nach Änderung der Belegung aktualisiert wird. Ein vorhandenes Projekt erneut öffnen.
4. Im PR Anforderungs-ID, Testergebnis, Browsernachweis und Ergebnis für das vorhandene Projekt den Kriterien zuordnen. Fehlenden Browserzugriff als Prüflücke angeben. CI am aktuellen Commit prüfen.

## GitHub MCP-Server · Prüfergebnisse eines PR zusammenfassen

1. Ticket vorstellen und Startsignal abwarten. Bestehende Tool-Verträge und Repository-Policies lesen. Prüfen, ob ein bestehender lesender Anwendungsfall erweitert werden kann.
2. Ergebnis für den aktuellen PR-Commit beschreiben. Festlegen, wie ein unbekannter Prüfstatus erkennbar bleibt. Bestehende Autorisierung und Adapter wiederverwenden.
3. Verträge und Dokumentation mit der Änderung prüfen. Vertragstests für erfolgreiche und unbekannte Zustände ausführen. Beim verweigerten Zugriff im Test prüfen, dass der GitHub-Adapter keinen Aufruf erhält.
4. Die Nachweise für Ausgabe, unbekannten Status und Berechtigungen im PR einzeln aufführen. Folgekorrekturen im bestehenden PR vornehmen und CI am neuen Commit erneut prüfen.

## Auftragsgrenzen

Bei „Prüfe, wo die Restfläche berechnet wird“ genügt eine lesende Analyse mit Fundstelle und Befund. Die Feature-Referenz wird erst bei einem Umsetzungsauftrag geladen. Bei „Korrigiere den Befund im offenen PR“ wird der zugehörige PR weiterverwendet.
