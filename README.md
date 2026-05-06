# Spotify Light

Eine einfache Spotify-ähnliche Web-App, mit der du Musik suchen, abspielen und unbegrenzt überspringen kannst.

## Features

- Musiktitel suchen
- Musik abspielen und pausieren
- Nächstes/vorheriges Lied
- Fortschrittsbalken mit Scrub-Funktion
- Unbegrenztes Überspringen

## Start

1. Öffne eine Konsole im Projektverzeichnis.
2. Starte den Webserver mit `python server.py`.
3. Öffne `http://localhost:8000` im deinem Browser.
4. Gib einen Suchbegriff ein — bereits ab dem ersten Buchstaben werden Vorschläge aus YouTube geladen.
5. Klicke auf ein Ergebnis, um es abzuspielen.

## Hinweis

Die App verwendet jetzt eine echte YouTube-Suche. Die Suche läuft über einen lokalen Proxy (`server.py`), der YouTube-Ergebnisse abruft und an das Frontend weitergibt.

Wenn du eigene YouTube-Videos hinzufügen möchtest, kannst du weiterhin `youtubeId`-Werte in `app.js` verwenden, aber die Suche basiert jetzt auf echten YouTube-Ergebnissen.
