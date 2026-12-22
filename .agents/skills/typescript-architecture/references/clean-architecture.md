# Clean Architecture

- Quellcodeabhängigkeiten zeigen nach innen. Die Domäne kennt ihre fachlichen Regeln und Werttypen. Anwendungsfälle koordinieren diese Regeln und externe Zugriffe.
- Definiere einen Port beim Verbraucher in der inneren Schicht. Beschreibe die benötigte Fähigkeit in fachlichen Begriffen. Auch bei nur einem Adapter kann diese Grenze sinnvoll sein.
- Adapter übersetzen technische Daten, Fehler und Protokolle an der Systemgrenze. Halte Transportformate und Details wie externe Seitennummerierung aus der Fachlogik heraus.
- Verbinde konkrete Adapter und Anwendungsfälle am zentralen Einstiegspunkt. Übergib Abhängigkeiten von außen.
- Teste Fachregeln ohne Infrastruktur, Anwendungsfälle mit austauschbaren Ports und Adapter gegen ihre externen Verträge.
