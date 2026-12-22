# Feature-Sliced Design

- Orientiere dich an den vorhandenen Schichten. Ein Feature verantwortet eine Nutzeraktion, eine Entität die Regeln eines Fachobjekts. Gemeinsame Hilfsmodule bleiben fachunabhängig.
- Nutze öffentliche Schnittstellen tieferer Schichten. Verknüpfe unabhängige Features auf der nächsthöheren zuständigen Ebene. Vermeide direkte Querimporte zwischen gleichrangigen Fachmodulen.
- Verwende den öffentlichen Moduleinstieg für externe Aufrufer. Importiere intern direkt und relativ, damit keine Rückimporte über den eigenen Einstieg entstehen.
- Die Oberfläche erfasst Eingaben und zeigt Ergebnisse. Das Modell berechnet und validiert unabhängig vom Browser. Gib strukturierte Prüfergebnisse an alle Verbraucher weiter.
- Teste das Zusammenspiel mehrerer Features dort, wo sie verbunden werden.
