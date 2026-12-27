# Hantelfant 🐘

Trainings-Tracker fürs Krafttraining als Web-App (PWA) – inspiriert von Hevy, aber komplett gratis.

**App öffnen:** https://n3r0x89.github.io/hantelfant/

## Funktionen
- Workouts loggen: Gewicht × Wdh., Satztypen (Aufwärmen, Normal, Drop, Versagen), Werte vom letzten Mal
- Pausentimer mit Ton und Vibration
- Routinen mit Satzzahl, Wiederholungsbereich und Pause
- Auto-Progression: schlägt das nächste Gewicht vor
- Übung tauschen, wenn ein Gerät belegt ist
- ~160 Übungen mit vielen Maschinen und Plate-Loaded-Geräten, eigene Übungen möglich
- Verlauf, Rekorde, Kurve fürs geschätzte 1RM
- Backup (JSON) und Import aus Hevy (CSV)

Alle Daten bleiben lokal auf dem Gerät.

## Installieren
Seite im Handy-Browser öffnen → Menü → „Zum Startbildschirm hinzufügen“.

## Geplant
- Trainingsplan & Kalender
- Körperdaten & Ernährung
- KI-Trainingspläne
- Installierbare App

## Bilder
Eigene KI-generierte Übungsillustrationen.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Grundgerüst (Kopf, Navigation, Container) |
| `css/app.css` | Gesamtes Design |
| `js/daten.js` | Übungsdatenbank, Bilder-Listen, Übersetzungen |
| `js/kern.js` | Helfer, Speichern, Geräte, Synonyme, Übungsfamilien |
| `js/auswertung.js` | Geräte-Einstellungen, Erholung, Rekorde, Tipps, Analyse, Muskelkarte, Routinen teilen |
| `js/funktionen.js` | Dashboard, Statistiken, Check-in, Profil, Plan-Assistent, Erfolge, Studios, Wochenplan |
| `js/werkzeuge.js` | Supersätze, Scheibenrechner, Backup, Rückblicke, Bilder offline, Startseite anpassen |
| `js/ansichten.js` | Ansichten, Rendern, Timer, Tastatur-Leiste |
| `js/aktionen.js` | Alle Aktionen (Knöpfe), Wischen, Import |
| `js/cloud.js` | Konto & Cloud-Sync (Supabase), Start der App |
| `sw.js` | Offline-Speicher & Updates (Version bei jeder Änderung erhöhen) |

Die Skripte werden in dieser Reihenfolge geladen und teilen sich einen gemeinsamen Bereich – die Reihenfolge in `index.html` nicht ändern.
