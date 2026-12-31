# GitHub

Reguläre GitHub-Integration verwenden, projektspezifische MCP-Vorgaben beachten. Schreibvorgänge prüfen. Fehlende native Unterstützung und unklare Ergebnisse ausdrücklich melden.

## Issues
Vor Anlage Duplikate prüfen. Native Typen Feature (Nutzerfunktion), Task (Technik, Recherche, Wartung), Bug (Fehler) setzen. Echte Blocker und Parent-/Sub-Issues nativ ohne Zyklen pflegen. Ticketbranches im Development-Bereich verknüpfen. Bestehende Branches dafür nie ersetzen. Namen, Labels und Textlinks ersetzen keine nativen Metadaten.

- Jedes neu erstellte Ticket enthält einen Abschnitt „Ziel“ mit mindestens zwei vollständigen Sätzen (vorzugsweise zwei bis vier). Beschreibe kurz und prägnant, was umgesetzt werden soll, warum die Änderung notwendig ist und welches Ergebnis erwartet wird. Der fachliche Zweck und wesentliche Umsetzungsumfang müssen auf Anhieb verständlich sein, ohne die Akzeptanzkriterien lesen zu müssen. Technische Details und prüfbare Anforderungen gehören in die Akzeptanzkriterien. Vermeide Wiederholungen und Fülltexte.
- Bei jeder Ticketerstellung konkrete, wesentliche unbeantwortete Fragen an den Auftraggeber unter „Offene Fragen“ dokumentieren und das GitHub-Label `question` zusätzlich zu den bisherigen Labels setzen. Falls es fehlt, anlegen; Schreibvorgang verifizieren. Bereits beantwortete Fragen, reine Rechercheaufträge, technische Detailentscheidungen im vereinbarten Rahmen und native Abhängigkeiten allein sind kein Grund für das Label.
- Werden solche Fragen erst später erkannt, das bestehende Ticket ebenfalls kennzeichnen. Entscheidungen im Ticket festhalten; `question` erst entfernen, wenn sämtliche wesentlichen offenen Fragen verbindlich geklärt sind. Andere Labels und native Beziehungen unverändert lassen. Keine betroffene Umsetzung vor Klärung; unabhängige Arbeit gemäß Entscheidungsregeln fortsetzen.

## Änderungen
- Kurzlebiger Branch vom Zielbranch, ein PR je zusammengehörigem Auftrag. Folgeänderungen im selben offenen PR, außer ausdrücklich anders gewünscht. Bei mehrdeutigem oder nicht beschreibbarem Ziel klären.
- Projektkürzel K aus AGENTS.md. Branch `K-Nummer-thema`, englisches kebab-case ohne Zusatzpräfix. Commit `K-Nummer type(scope): description`, Conventional Commits, Pflicht-Scope, englischer Imperativ, insgesamt höchstens 72 Zeichen. Ohne Issue entfällt jeweils `-Nummer`. Keine Nummer erfinden oder dafür Tickets anlegen.
- Je Commit ein Zweck. Zusammengehörige Implementierung, Tests und Anforderungen gemeinsam buildbar halten. Diff vorab prüfen, keine fremden Änderungen. Abgeschlossene Schritte zeitnah committen und pushen. Keine starren Zeilengrenzen, zusätzlichen PRs oder Pflicht-Builds je Commit.
- PR mit Ziel, Änderungen, Ticket, Prüfungen und offenen Punkten. Closing-Keywords nur bei vollständiger Erledigung.

## Integration
Erst nach Freigabe und erfolgreichen Prüfungen des aktuellen Stands mergen. Merge-Commit als Standard, konfliktfreies regelkonformes Rebase möglich. Squash, Force-Push oder Historienänderung nur ausdrücklich autorisiert. Nach Merge den eigenen Remote-Quellbranch als Teil des freigegebenen Ablaufs löschen, sofern vollständig integriert, ungeschützt, kein Standardbranch und für keinen weiteren offenen PR nötig. Bei Unsicherheit erhalten und Blocker melden.
