---
title: "ShotPost: Meyton-Ergebnisse automatisch auf den eigenen Server bringen"
date: 2026-11-30
tags: ["projekt", "csharp", "dotnet", "avalonia"]
excerpt: "Eine Desktop-App in C#/.NET, die Schießergebnisse aus der Datenbank einer Meyton-Anlage liest und an einen eigenen Server sendet. Was sie macht, welche Hürden sie aus dem Weg räumt und wie sie gebaut ist."
---

In vielen Schützenvereinen steht eine elektronische Schießanlage von Meyton. Jeder Schuss wird gemessen und landet in einer Datenbank auf dem Rechner im Schützenhaus. Dort bleiben die Ergebnisse dann auch: Wer sie auf der Vereinshomepage zeigen will, muss sie exportieren oder von Hand übertragen.

ShotPost schließt diese Lücke. Die App läuft auf dem Rechner neben der Anlage, liest die Ergebnisse und sendet sie an einen frei einstellbaren Server. Der Quellcode liegt offen auf [GitHub](https://github.com/Devroots-Site/ShotPost).

## Was das Programm macht

- **Lesen:** ShotPost verbindet sich mit der Meyton-Datenbank (SSMDB2, MariaDB/MySQL) und liest Scheiben, Serien und Treffer.
- **Auswählen:** In den Einstellungen legt man fest, welche Tabellen und welche Felder gesendet werden. Eine Vorschau zeigt den Aufbau des JSON, bevor etwas das Haus verlässt.
- **Senden:** Die Daten gehen per HTTP-POST an die eingetragene Adresse, auf Wunsch mit einem eigenen Header, zum Beispiel für einen API-Schlüssel.
- **Automatisch oder von Hand:** Der Sync läuft im eingestellten Intervall für den aktuellen Tag. Einzelne Tage lassen sich zusätzlich manuell nachsenden.
- **Ansehen:** Eine Datenbank-Ansicht zeigt die Einträge der Anlage, ohne sie verändern zu können.

## Welche Hürden es aus dem Weg räumt

### Ergebnisse müssen nicht mehr abgetippt werden

Der naheliegende Weg ohne Werkzeug ist Handarbeit: nach dem Schießabend exportieren, zusammenfassen, auf die Homepage stellen. Das kostet Zeit, hängt an einer Person und ist fehleranfällig. Mit ShotPost stehen die Ergebnisse kurz nach dem Schuss auf dem Server.

### Die Datenbank des Herstellers bleibt unangetastet

Die SSMDB2 gehört Meyton. Ein Werkzeug, das dort schreibt, riskiert im schlimmsten Fall den Betrieb der Anlage. ShotPost führt deshalb ausschließlich `SELECT`-Abfragen aus. Tabellen- und Spaltennamen kommen aus festen Listen, Werte gehen als Parameter in die Abfrage. Was schon gesendet wurde, merkt sich die App in einer eigenen SQLite-Datei und nicht in der Datenbank der Anlage.

### Unterschiedliche Versionen der Anlage

Je nach Softwarestand der Anlage sieht das Schema anders aus, und die Datenbank kennt ihre eigene Versionsnummer nicht. ShotPost fragt deshalb nicht nach der Version, sondern prüft, welche Spalten vorhanden sind. Fehlt eine Spalte, steht an ihrer Stelle `NULL` in der Abfrage:

```sql
-- Ältere Version: StandNrText gibt es noch nicht
SELECT `ScheibenID`, NULL AS `StandNrText` FROM `Scheiben` ORDER BY ScheibenID
```

Dadurch liefert jede Version dieselben Spaltennamen, und derselbe Code passt für alle. Zum Testen laufen vier Schemastände (V5, V7, V8, V9) parallel als Docker-Container.

### Doppelte und halbfertige Daten

Ein Sync, der alle paar Minuten läuft, darf nichts doppelt senden und keine Scheibe erwischen, auf die gerade noch geschossen wird.

- Für jede Scheibe wird ein SHA-256-Hash über genau das JSON gebildet, das gesendet würde. Gleicher Hash heißt: nichts zu tun. Ändert sich ein Wert in der Anlage oder die Feldauswahl, geht die Scheibe von selbst erneut raus.
- Scheiben, deren letzter Treffer jünger als 60 Sekunden ist, werden zurückgestellt. Der Schütze schießt vermutlich noch.
- Gesendet wird in Paketen zu 25 Scheiben. Erst nach einer erfolgreichen Antwort gilt ein Paket als erledigt.

### Wackliges Netz und ausgeschalteter Rechner

Im Schützenhaus ist das Internet nicht immer stabil, und der Rechner läuft nicht jeden Tag. Schlägt ein Paket fehl, bricht der Lauf ab. Was angekommen ist, bleibt markiert, der Rest geht beim nächsten Lauf raus. War ShotPost ein paar Tage aus, holt die Automatik die verpassten Tage nach, höchstens sieben Tage zurück. Ein Lauf lässt sich jederzeit wiederholen, ohne dass etwas doppelt ankommt.

### Kein fester Server vorgeschrieben

ShotPost ist nicht an eine bestimmte Homepage gebunden. Adresse, Header und Felder sind einstellbar, der Server muss nur ein JSON dieser Form annehmen:

```json
{ "Scheiben": [], "Serien": [], "Treffer": [] }
```

Damit lässt sich jede eigene Schnittstelle anbinden. Weil geänderte Scheiben erneut kommen, sollte der Server die Datensätze über ihre Schlüsselfelder einfügen oder aktualisieren.

## Wie es gebaut ist

| Thema | Eingesetzt |
| --- | --- |
| Sprache und Laufzeit | C# auf .NET 10 |
| Oberfläche | Avalonia UI 12 mit MVVM (CommunityToolkit.Mvvm) |
| Zugriff auf die Anlage | MySqlConnector und Dapper |
| Sync-Stand | SQLite (Microsoft.Data.Sqlite) |
| Qualität | CSharpier, Analyzer, GitHub Actions |
| Dokumentation | VitePress |

Zwei Entscheidungen will ich begründen:

**Dapper statt EF Core.** Beruflich arbeite ich viel mit EF Core. Hier passt es nicht: Die Datenbank gehört nicht mir, ich spiele keine Migrationen ein, und je nach Version fehlen Spalten. Ein festes EF-Modell würde daran scheitern. Mit Dapper und selbst gebauten Abfragen ist das wenig Code.

**SQLite statt JSON-Datei.** Den Sync-Stand in einer JSON-Datei zu halten, wäre bei vielen Scheiben langsam und nach einem Absturz mitten im Schreiben kaputt. SQLite schreibt transaktional und bringt die nötige Bibliothek für Windows, Linux und macOS mit.

In der CI sind Warnungen Fehler. Formatierung, Build und Analyzer laufen bei jedem Pull Request. Die Entwickler-Doku liegt im selben Repository und wird mit dem Code zusammen gepflegt.

## Stand und nächste Schritte

ShotPost ist in Entwicklung. Grundgerüst, Einstellungen, Datenbank-Ansicht und Datenzugriff sind im Hauptzweig. Der Sync mit Dashboard sowie die Installer für Windows, Linux und macOS liegen als Pull Requests zur Durchsicht bereit. Offene Punkte kenne ich: Das Datenbank-Passwort steht noch unverschlüsselt in der Einstellungsdatei, und die Installer sind noch nicht signiert.

## Was ich mitnehme

- **Feature-Erkennung schlägt Versionsnummern.** Zu prüfen, was tatsächlich da ist, ist robuster, als sich auf eine Nummer zu verlassen, die es gar nicht gibt.
- **Wiederholbarkeit zuerst.** Wenn jeder Lauf gefahrlos noch einmal laufen kann, werden Fehler im Netz zu einer Nebensache.
- **Fremde Systeme nur lesen.** Die klare Grenze hat viele Entscheidungen einfacher gemacht.
- **C# und .NET auch privat.** Seit ich beruflich mit C# arbeite, wollte ich ein eigenes Projekt damit von Grund auf bauen. Avalonia war dafür ein guter Einstieg in Desktop-Oberflächen.
