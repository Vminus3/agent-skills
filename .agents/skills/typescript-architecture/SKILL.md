---
name: typescript-architecture
description: Für Planung, Umsetzung und Prüfung von TypeScript- und TSX-Funktionen, Fachlogik, Modulgrenzen, Abhängigkeiten und strukturellen Änderungen.
---
# TypeScript-Architektur

## Architektur bestimmen

Ermittle die geltenden Grenzen aus AGENTS.md, akzeptierten Architekturentscheidungen (ADRs) und Architekturdokumentation. Gleiche sie mit Architekturtests, Importen und Aufrufern des betroffenen Moduls ab. Kläre wesentliche Widersprüche, bevor du das betroffene Verhalten änderst. Bestehende Abweichungen sind kein Präzedenzfall.

Nutze etablierte Muster. Dokumentiere neue, bestätigte Grundsatzentscheidungen im ADR-Format des Projekts mit Alternativen und Folgen. Für die Anwendung bestehender Entscheidungen genügt der vorhandene ADR.

## Zuständigkeit und Struktur

- Ordne jede Fachregel dem verantwortlichen Modul zu. Halte Daten und Verhalten zusammen. Koordiniere mehrere Module in der dafür vorgesehenen Schicht.
- Trenne Fachlogik von Darstellung, Transport und Speicherung. Reine Berechnungen brauchen keine Infrastruktur.
- Erweitere passende Module zuerst. Schaffe neue Grenzen nur für eigenständige Aufgaben oder echte Abhängigkeiten. Vermeide leere Verzeichnisse, vorsorgliche Fabriken und reine Weiterleitungen.
- Nutze über Modulgrenzen die vorgesehenen öffentlichen Zugänge. Halte interne Details privat und bestehende Verträge stabil. Vermeide globale Sammelexporte und Zyklen.

## Grenzen prüfen

Prüfe vor Grenzänderungen die einschlägigen Architekturtests. Kontrolliere geänderte Exporte, statische, dynamische und reine Typimporte auf zulässige Richtung. Prüfe Lücken manuell. Passe Tests nur an beschlossene Grenzänderungen an. Schwäche sie für eine Implementierung niemals ab.

Bei reiner Analyse benenne Fundstelle, Auswirkung und kleinste Korrektur ohne Codeänderung.

## Vertiefung

Öffne nur bei einer konkreten, im Projekt ungeklärten Frage das passende Profil:

- [Clean Architecture](references/clean-architecture.md) für Ports, Adapter und Abhängigkeitsumkehr.
- [Feature-Sliced Design](references/feature-sliced-design.md) für fachliche Module und deren Zusammenspiel.
