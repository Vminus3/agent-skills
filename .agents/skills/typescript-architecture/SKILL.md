---
name: typescript-architecture
description: Bei TypeScript- und TSX-Projekten für neue Features, Änderungen an fachlicher Logik, Modulgrenzen, Abhängigkeiten, Refactorings und Architektur-Reviews einsetzen. Verbindet Feature-Sliced Design und Clean Architecture mit einer konkreten Zielstruktur für den PV-Dachplaner. Für reine Text- oder Stylingänderungen ohne strukturelle Auswirkungen überspringen.
---

# TypeScript-Architektur

## Vor der Änderung

- Lies die geltende AGENTS.md, relevante Abschnitte der ARCHITECTURE.md und einschlägige Architecture Decision Records (ADRs). Prüfe die betroffenen Module, ihre Aufrufer, Tests und die vorhandenen TypeScript- und Importregeln.
- Bestimme, welcher fachliche Bereich das Verhalten verantwortet. Prüfe, ob er bereits eine passende Schnittstelle anbietet.
- Respektiere bestehende Architekturentscheidungen. Bei einer offenen, projektweiten Architekturfrage erläutere die konkreten Optionen und ihre Folgen, empfehle eine und frage gezielt nach. Bei „skip“ entscheide selbst und begründe die Wahl. Dokumentiere neue Architekturentscheidungen mit Kontext, Alternativen, Entscheidung und Folgen im ADR-Format des Projekts. Für gewöhnliche Änderungen innerhalb bestehender Grenzen genügt die vorhandene Entscheidung.
- Bei einer Analyse liefere Befunde mit Dateipfad, Auswirkung und kleinstmöglicher Korrektur. Ändere dabei keinen Code.

## Zielstruktur

Nutze diese vereinfachte Form von Feature-Sliced Design. Übernimm außerhalb des PV-Dachplaners die Fachbegriffe des jeweiligen Projekts. Lege nur benötigte Verzeichnisse an. Migriere bestehenden Code schrittweise im Umfang der Aufgabe. Stelle weder Sprache noch Framework ungefragt um.

```text
src/
  app/
  features/
    roof-planning/
    substructure/
    module-placement/
    shading/
    mppt/
    amortization/
    project-management/
  entities/
    roof/
    solar-module/
    inverter/
    battery/
  shared/
    ui/
    geometry/
    math/
    utils/
```

| Ebene | Verantwortung | Erlaubte direkte Abhängigkeiten innerhalb von src |
| --- | --- | --- |
| app | Einstieg, Navigation, Zusammenspiel von Features, konkrete Adapter verdrahten | features, entities, shared |
| features | Nutzeraktionen und Anwendungsfälle | entities, shared |
| entities | Fachobjekte, Werttypen und ihre eigenen Regeln | shared |
| shared | Fachunabhängige UI, Geometrie, Mathematik und kleine Hilfsfunktionen | andere unabhängige shared-Module ohne Zyklen |

- Importiere keine anderen Features aus einem Feature und keine anderen Entities aus einer Entity. Das gilt auch für Typimporte. Verknüpfe Features in app und führe mehrere Fachobjekte im zuständigen Anwendungsfall zusammen.
- Exportiere pro Modul nur die benötigte öffentliche API über index.ts. Nutze innerhalb des Moduls direkte relative Importe. Vermeide Rückimporte über den eigenen Einstiegspunkt, globale Sammeldateien und Zyklen.
- Verschiebe Fachlogik auch bei mehrfacher Verwendung nicht in shared/utils. Prüfe zuerst, welchem Fachobjekt sie gehört. Halte etwa den Schnitt zweier Strecken in shared/geometry und die Prüfung eines Dachüberstands im zuständigen Fachmodul.

## Aufbau eines Features

```text
features/mppt/
  ui/
  model/
  services/
  validation/
  tests/
  index.ts
```

- ui rendert Daten, nimmt Eingaben entgegen und ruft Anwendungsfälle auf. Halte fachliche Berechnungen aus Komponenten und Hooks heraus.
- model enthält fachliche Typen, Zustand und reine Berechnungen. validation prüft Eingaben und fachliche Bedingungen und liefert strukturierte Fehler. Beide bleiben unabhängig von UI, Browser-APIs, Netzwerk und Speicherung.
- services koordiniert Anwendungsfälle. Definiere benötigte externe Zugriffe über schmale Schnittstellen beim Verbraucher. Übergib konkrete Implementierungen von außen. Vermeide zusätzliche Abstraktionen für einfache reine Funktionen.
- tests enthält fokussierte Tests gemäß Projektkonvention. index.ts stellt den öffentlichen Vertrag bereit.

Beispiel für einen Wechsel des Wechselrichters mit vier auf zwei MPPT-Eingänge. Das Modell der Entity inverter liefert die verfügbaren Eingänge und Grenzwerte. features/mppt/validation meldet ungültige Zuordnungen mit Eingangsnummer, Fehlercode und gegebenenfalls Istwert, Grenzwert und Einheit. Die UI markiert betroffene Module. app verwendet dasselbe Prüfergebnis, um die Amortisationsberechnung zu sperren. Vermeide doppelte Prüfregeln und direkte Importe zwischen mppt und amortization.

## Qualität sichern

- Verwende präzise Typen, eindeutige Einheiten und bei externen Daten unknown mit Laufzeitprüfung. Begründe unvermeidbares any lokal. Vermeide Typzusicherungen, die fehlende Validierung verdecken.
- Teste neue und geänderte fachliche Berechnungen mit Normalfällen, Grenzwerten und ungültigen Eingaben. Prüfe bei Fehlerkorrekturen den ursprünglichen Fehler mit einem Regressionstest. Teste das Zusammenspiel mehrerer Features an der Stelle, die sie verbindet.
- Führe die verfügbaren projektüblichen Prüfungen für Typen, Tests, Lint und Abhängigkeiten aus. Prüfe geänderte Importe manuell, falls keine automatischen Architekturtests existieren. Führe keine neuen Werkzeuge ungefragt ein.
- Berichte knapp über betroffene Module, begründete Abweichungen und tatsächlich ausgeführte Prüfungen. Weise auf offene Punkte außerhalb des Auftrags separat hin. Vermeide sachfremde Änderungen.
