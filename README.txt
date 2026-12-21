PELM ENTDECKEN – DIGITALER GÄSTEFÜHRER
Version 1.0.0 | Inhaltliche Grundlage: Gästemappe Pelm, Stand 21.12.2026

GITHUB PAGES: NEUES, UNABHÄNGIGES PROJEKT
1. Auf github.com anmelden.
2. Unter New repository ein öffentliches Repository namens pelm-entdecken erstellen.
   Das Projekt challenge-coin-designer bleibt unverändert.
3. Das ZIP entpacken. Folgende Dateien direkt in die Wurzelebene des neuen
   Repositorys hochladen (nicht einen Unterordner):
      index.html
      manifest.webmanifest
      sw.js
      icon-192.png
      icon-512.png
      icon-180.png
      .nojekyll (optional)
4. Änderungen mit Commit changes speichern.
5. Settings > Pages > Build and deployment > Source: Deploy from a branch.
   Branch main und / (root) auswählen, dann Save.
6. Den bereitgestellten HTTPS-Link im Browser öffnen.
   Bei GitHub-Benutzer eifelzwerg wäre die erwartete Adresse:
   https://eifelzwerg.github.io/pelm-entdecken/
   (Der tatsächliche Link wird von GitHub angezeigt; erst nach Veröffentlichung.)

IPHONE
Safari: veröffentlichte Webseite öffnen > Teilen > Zum Home-Bildschirm > Hinzufügen.
Die Seite ist auch ohne Installation als normale Website benutzbar.

ANDROID
Chrome: Webseite öffnen > Browsermenü > App installieren / Zum Startbildschirm.

OFFLINE
Die vollständige App speichert die eigenen Dateien nach dem ersten erfolgreichen
Online-Aufruf lokal. Externe Karten, Veranstalterseiten, Fahrpläne und andere Links
benötigen weiterhin Internet. Browser können Offline-Speicher löschen.
Die index.html enthält sämtliche Inhalte, die Illustration und die PDF als Daten;
sie funktioniert auch ohne zusätzliche Dateien als einfache Web-App, jedoch
ohne die getestete Service-Worker-Offline-Installation.

AKTUALISIERUNG
In der index.html liegt der Inhalt im Script-Element mit id="app-data".
Bei Änderungen an App oder Inhalt Versionsstand und, bei neuer Offline-Version,
die Cachenummer in sw.js hochsetzen. Aktuelle Veranstaltungen im jeweiligen Jahr
neu recherchieren; Termin- und Öffnungszeiten-Angaben immer vor dem Besuch prüfen.

DATENSCHUTZ
Keine Anmeldung, kein Tracking. Merkliste wird im lokalen Browserspeicher gespeichert.
Karten- und Veranstalterlinks verlassen die App; dort gelten die Regeln des Anbieters.
Keine privaten Hausdaten oder WLAN-Zugangsdaten in ein öffentliches Projekt hochladen.
