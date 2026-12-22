# GitHub

Reguläre GitHub-Integration verwenden, projektspezifische MCP-Vorgaben beachten. Schreibvorgänge prüfen. Fehlende native Unterstützung und unklare Ergebnisse ausdrücklich melden.

## Issues
Vor Anlage Duplikate prüfen. Native Typen Feature (Nutzerfunktion), Task (Technik, Recherche, Wartung), Bug (Fehler) setzen. Echte Blocker und Parent-/Sub-Issues nativ ohne Zyklen pflegen. Ticketbranches im Development-Bereich verknüpfen. Bestehende Branches dafür nie ersetzen. Namen, Labels und Textlinks ersetzen keine nativen Metadaten.

## Änderungen
- Kurzlebiger Branch vom Zielbranch, ein PR je zusammengehörigem Auftrag. Folgeänderungen im selben offenen PR, außer ausdrücklich anders gewünscht. Bei mehrdeutigem oder nicht beschreibbarem Ziel klären.
- Projektkürzel K aus AGENTS.md. Branch `K-Nummer-thema`, englisches kebab-case ohne Zusatzpräfix. Commit `K-Nummer type(scope): description`, Conventional Commits, Pflicht-Scope, englischer Imperativ, insgesamt höchstens 72 Zeichen. Ohne Issue entfällt jeweils `-Nummer`. Keine Nummer erfinden oder dafür Tickets anlegen.
- Je Commit ein Zweck. Zusammengehörige Implementierung, Tests und Anforderungen gemeinsam buildbar halten. Diff vorab prüfen, keine fremden Änderungen. Abgeschlossene Schritte zeitnah committen und pushen. Keine starren Zeilengrenzen, zusätzlichen PRs oder Pflicht-Builds je Commit.
- PR mit Ziel, Änderungen, Ticket, Prüfungen und offenen Punkten. Closing-Keywords nur bei vollständiger Erledigung.

## Integration
Erst nach Freigabe und erfolgreichen Prüfungen des aktuellen Stands mergen. Merge-Commit als Standard, konfliktfreies regelkonformes Rebase möglich. Squash, Force-Push oder Historienänderung nur ausdrücklich autorisiert. Nach Merge den eigenen Remote-Quellbranch als Teil des freigegebenen Ablaufs löschen, sofern vollständig integriert, ungeschützt, kein Standardbranch und für keinen weiteren offenen PR nötig. Bei Unsicherheit erhalten und Blocker melden.
