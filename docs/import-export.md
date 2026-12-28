---
id: import-export
title: Import & Export
description: Kontakte aus vCard oder dem Telefonbuch importieren und als vCard exportieren.
---

# Import & Export

Du kannst Kontakte aus anderen Quellen übernehmen und deine Kontakte wieder
ausgeben.

![Import-Vorschau mit neuen Verbindungen und abweichenden Angaben](/img/import-preview.png)
*Die Vorschau zeigt je Person, was neu ist und was von deinen Angaben abweicht.*

## Importieren

FriendMap versteht **vCard-Dateien** (.vcf) und – in der App – das **Telefonbuch**
des Geräts.

1. Öffne **Kontakte → Import / Export / Duplikate → Importieren** und wähle die Datei
   oder die Gerätekontakte.
2. Wähle oben, in welche **Gruppen** neue Kontakte kommen.
3. Kreuze in der **Vorschau** die Personen an, die du übernehmen willst. Mit den
   Filtern **Neu**, **Geändert** und **Unverändert** behältst du die Übersicht.
4. Tippe auf **Importieren**.

![Import mit Gruppenauswahl und Filtern](/img/import-start.png)
*Zuerst die Gruppen, dann die Personen auswählen.*

Grosse Dateien werden **in Blöcken** gespeichert, ein Balken zeigt den Fortschritt.
Lass die Seite dabei geöffnet. Bricht die Verbindung ab, geht es mit **Import
fortsetzen** an derselben Stelle weiter.

### Bereits vorhandene Personen

FriendMap erkennt gleiche Personen anhand von **Name, Telefon und E-Mail**, auch bei
unterschiedlicher Schreibweise der Nummer (`0` oder `+41`). Du wählst je Person:

- **Zusammenführen** – der bestehende Kontakt wird ergänzt.
- **Neu anlegen** – es entsteht ein eigener Kontakt. Das ist vorgewählt, wenn der Name
  zwar gleich ist, das Geburtsdatum aber klar abweicht.

Beim Zusammenführen geht nichts verloren: **Deine bestehenden Angaben bleiben**, ausser
du wählst ausdrücklich **Übernehmen**. Ohne Rückfrage ergänzt werden nur leere Felder,
zusätzliche Telefonnummern und E-Mail-Adressen sowie ein fehlendes Geburtsjahr.
Dieselbe Telefonnummer mit und ohne Vorwahl wird nicht doppelt eingetragen.

### Verbindungen

Enthält die Datei Beziehungen, werden sie mit importiert. **Neue Verbindungen** stehen
schon in der Vorschau. Hast du zwischen zwei Personen bereits eine andere Art erfasst,
bleibt deine bestehen.

### Wahrscheinlich Verstorbene

Personen, die heute **über 120 Jahre** alt wären, listet FriendMap separat auf.
Angekreuzte werden als verstorben markiert, ein Todesdatum wird nie erfunden.

### Kontakte anderer Personen

Gehört ein Kontakt jemand anderem, darf er nur mit dessen Zustimmung in deine Gruppe.
Nach dem Import kannst du mit **Freigabe anfragen** alle fehlenden Freigaben auf einmal
anfragen. Jeder Eigentümer erhält dafür nur eine E-Mail.

![Ergebnis des Imports mit dem Knopf Freigabe anfragen](/img/import-result.png)
*Nach dem Import siehst du, was angelegt und ergänzt wurde und wo eine Freigabe fehlt.*

### Adressen auf der Karte

Neue Adressen werden **nach und nach im Hintergrund** gesucht. Bei vielen Kontakten
dauert es deshalb eine Weile, bis alle auf der [Karte](map.md) erscheinen.

## Letzte Importe

Unter **Letzte Importe** siehst du, welche Kontakte deine letzten fünf Importe neu
angelegt haben und welche du seither bearbeitet hast. Ausgewählte kannst du dort wieder
**löschen**. Das lässt sich nicht rückgängig machen.

![Letzte Importe mit den neu angelegten Kontakten](/img/imports.png)
*Kontakte, die nur ergänzt wurden, stehen nicht in dieser Liste.*

In der Kontaktliste zeigt der Filter **Letzter Import** nur die neuen Kontakte des
letzten Durchgangs.

## Exportieren

Im Reiter **Exportieren** gibst du Kontakte als **vCard** aus – wahlweise **eine
Gruppe** oder alle. Exportiert werden Namen, Kanäle mit Bezeichnungen, Adresse,
Geburtstag, weitere Daten, Haustiere, Beziehungen und Foto.

![Export als vCard-Datei](/img/manage-export.png)
*Die vCard eignet sich auch als Sicherungskopie.*

In der App öffnet sich beim Export der **Teilen-Dialog** des Geräts, sodass du die
Datei direkt weitergeben oder speichern kannst.

:::tip
Bei Personen ohne Geburtsjahr nutzt FriendMap nur Monat und Tag – so bleibt der
Export korrekt, ohne ein falsches Jahr zu erfinden.
:::
