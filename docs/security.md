---
id: security
title: Sicherheit
description: Passwort, Zwei-Faktor-Schutz, Passkeys, Sitzungen und Konto löschen.
---

# Sicherheit

FriendMap schützt deine Daten. Unter **Profil → Sicherheit** verwaltest du alles.

![Sicherheits-Einstellungen mit Zwei-Faktor und Sitzungen](/img/profile-security.png)
*Unter Sicherheit findest du Passwort, Zwei-Faktor-Schutz, Passkeys und deine Sitzungen.*

## Passwort

Dein Passwort braucht mindestens **10 Zeichen** und verschiedene Zeichenarten. Ein
Passwortwechsel beendet andere Sitzungen. Konten, die sich über **Google** anmelden,
brauchen kein eigenes Passwort.

## Zwei-Faktor-Schutz

- **E-Mail-Code:** Ohne weitere Methode schickt FriendMap beim Login einen
  **6-stelligen Code** per E-Mail.
- **Authenticator-App (TOTP):** Richtest du eine App ein, ersetzt deren Code den
  E-Mail-Code – der sicherere Weg.
- **Passkey:** Melde dich ohne Passwort per Fingerabdruck, Gesicht oder
  Sicherheitsschlüssel an. Passkeys lassen sich hinzufügen und entfernen.

Zum Hinzufügen oder Entfernen einer Methode fragt FriendMap einen **Nachweis** ab
(Code oder Passwort).

## Aktive Sitzungen

Du siehst deine angemeldeten **Geräte/Sitzungen** und kannst andere **beenden**.
Ungewohnte Anmeldungen (andere Geräte/Orte) werden markiert. Eine getrennte
Offline-Kopie auf einem anderen Gerät wird dadurch nicht aus der Ferne gelöscht,
verliert aber beim nächsten Online-Zugriff den Zugang.

## Konto löschen

Unter **Profil → Sicherheit** kannst du dein Konto löschen. Zuerst zeigt eine
**Vorschau**, was mit deinen Gruppen und Kontakten geschieht:

- **Eigene Gruppen** kannst du an eine andere Person übergeben oder löschen.
- Kontakte in **fremden Gruppen** übernimmt deren Besitzer.
- Kontakte **ohne Nachfolge** werden gelöscht.

Die Löschung ist endgültig und wird mit deinem Passwort bestätigt (bei
Google-Konten ohne Passwortfeld).

:::note
Für die App verlangt Google einen öffentlichen Lösch-Weg: Er ist unter
`friendmap.ch/delete-account` erreichbar und beschreibt die Löschung in der App und
per E-Mail.
:::
