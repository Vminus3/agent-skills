# GitHub

Reguläre GitHub-Integration verwenden, projektspezifische MCP-Vorgaben beachten. Schreibvorgänge prüfen. Fehlende native Unterstützung und unklare Ergebnisse ausdrücklich melden.

## Issues
Vor Anlage Duplikate prüfen. Native Typen Epic (übergeordnetes Arbeitspaket), Feature (Nutzerfunktion), Task (Technik, Recherche, Wartung), Bug (Fehler) setzen. Echte Blocker und Parent-/Sub-Issues nativ ohne Zyklen pflegen. Ticketbranches im Development-Bereich verknüpfen. Bestehende Branches dafür nie ersetzen. Namen, Labels und Textlinks ersetzen keine nativen Metadaten.

- Epics ausschließlich am nativen Typ `Epic` erkennen und diesen bei der Anlage setzen und prüfen. Titel ohne `Epic:`-Präfix schreiben. Untertickets nativ verknüpfen. Ein leeres Epic bleibt ein Epic. Ein Feature, Task oder Bug mit Untertickets behält seinen Typ. Fehlt der Typ im Zielkonto, die fehlende Fähigkeit melden und keinen Ersatztyp setzen.

- Jedes neu erstellte Ticket enthält einen Abschnitt „Ziel“ mit mindestens zwei vollständigen Sätzen (vorzugsweise zwei bis vier). Beschreibe kurz und prägnant, was umgesetzt werden soll, warum die Änderung notwendig ist und welches Ergebnis erwartet wird. Der fachliche Zweck und wesentliche Umsetzungsumfang müssen auf Anhieb verständlich sein, ohne die Akzeptanzkriterien lesen zu müssen. Technische Details und prüfbare Anforderungen gehören in die Akzeptanzkriterien. Vermeide Wiederholungen und Fülltexte.
- Bei jeder Ticketerstellung konkrete, wesentliche unbeantwortete Fragen an den Auftraggeber unter „Offene Fragen“ dokumentieren und das GitHub-Label `question` zusätzlich zu den bisherigen Labels setzen. Falls es fehlt, anlegen; Schreibvorgang verifizieren. Bereits beantwortete Fragen, reine Rechercheaufträge, technische Detailentscheidungen im vereinbarten Rahmen und native Abhängigkeiten allein sind kein Grund für das Label.
- Werden solche Fragen erst später erkannt, das bestehende Ticket ebenfalls kennzeichnen. Entscheidungen im Ticket festhalten; `question` erst entfernen, wenn sämtliche wesentlichen offenen Fragen verbindlich geklärt sind. Andere Labels und native Beziehungen unverändert lassen. Keine betroffene Umsetzung vor Klärung; unabhängige Arbeit gemäß Entscheidungsregeln fortsetzen.

## Ticketzuschnitt

- Formuliere für jedes Umsetzungsticket genau ein Ergebnis. Benenne die Grenze zu benachbarten Aufgaben und die Kriterien, anhand derer sich das Ergebnis unabhängig prüfen, mergen und abschließen lässt. Erforderliche Voraussetzungen dürfen als Abhängigkeiten vorangehen.
- Prüfe vor dem Start, ob ein Teil separat abgenommen werden könnte oder der Abschluss auf eine andere Lieferung warten müsste. Zerlege größere Vorhaben vor der Entwicklung in ein Epic mit kleinen, eigenständig abschließbaren Untertickets. Verwende vorhandene Epics und Tickets weiter. Pflege echte Abhängigkeiten in Ausführungsrichtung ohne Zyklen.
- Schneide nach beobachtbarem Verhalten. Zusammengehörige Änderungen über mehrere Schichten, ihre Tests und die nötige Dokumentation bleiben zusammen. Starre Grenzen für Dateien oder Codezeilen entfallen.
- Erfasse neue Anforderungen während der Umsetzung in eigenen Folgetickets. Wenn der Umfang erheblich wächst, halte die Erweiterung an und teile die Restarbeit auf. Ordne jedes bisherige Kriterium eindeutig zu, verlinke die Übergabe in Ticket und PR und bewahre den erreichten Stand. Kläre wesentliche Umfangsänderungen gemäß den Entscheidungsregeln.
- Fehler, die das vereinbarte Ergebnis verhindern, und erforderliche Sicherheitsprüfungen bleiben Teil des aktuellen Tickets. Übergreifende Integrationsprüfungen erhalten bei Bedarf ein eigenes Ticket mit konkreten Voraussetzungen und Nachweisen. Verschiebe keine notwendige Merge-Bedingung, um einen PR vorzeitig abzuschließen.
- Schließe das Ticket nach vollständiger Umsetzung, erfolgreicher Prüfung und vorgeschriebener Integration seines vereinbarten Umfangs ab. Unabhängige Folgearbeiten halten den PR nicht offen. Prüfe das Gesamtziel anschließend am Epic.

## Änderungen
- Kurzlebiger Branch vom Zielbranch, ein PR je zusammengehörigem Auftrag. Korrekturen innerhalb des vereinbarten Umfangs im selben offenen PR, neue Anforderungen gemäß [Ticketzuschnitt](#ticketzuschnitt) getrennt bearbeiten. Bei mehrdeutigem oder nicht beschreibbarem Ziel klären.
- Projektkürzel K aus AGENTS.md. Branch `K-Nummer-thema`, englisches kebab-case ohne Zusatzpräfix. Commit `K-Nummer type(scope): description`, Conventional Commits, Pflicht-Scope, englischer Imperativ, insgesamt höchstens 72 Zeichen. Ohne Issue entfällt jeweils `-Nummer`. Keine Nummer erfinden oder dafür Tickets anlegen.
- Je Commit ein Zweck. Zusammengehörige Implementierung, Tests und Anforderungen gemeinsam buildbar halten. Diff vorab prüfen, keine fremden Änderungen. Abgeschlossene Schritte zeitnah committen und pushen. Keine starren Zeilengrenzen, zusätzlichen PRs oder Pflicht-Builds je Commit.
- PR mit Ziel, Änderungen, Ticket, Prüfungen und offenen Punkten. Closing-Keywords nur bei vollständiger Erledigung.

## Integration
Erst nach Freigabe und erfolgreichen Prüfungen des aktuellen Stands mergen. Merge-Commit als Standard, konfliktfreies regelkonformes Rebase möglich. Squash, Force-Push oder Historienänderung nur ausdrücklich autorisiert. Nach Merge den eigenen Remote-Quellbranch als Teil des freigegebenen Ablaufs löschen, sofern vollständig integriert, ungeschützt, kein Standardbranch und für keinen weiteren offenen PR nötig. Bei Unsicherheit erhalten und Blocker melden.
