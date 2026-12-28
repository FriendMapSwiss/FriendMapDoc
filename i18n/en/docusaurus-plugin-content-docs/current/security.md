---
id: security
title: Security
description: Password, two-factor protection, passkeys, sessions, and account deletion.
---

# Security

FriendMap protects your data. You manage everything under **Profile → Security**.

![Security settings with two-factor protection and sessions](/img/en/profile-security.png)
*Under Security, you'll find your password, two-factor protection, passkeys, and your sessions.*

## Password

Your password needs at least **10 characters** and different types of characters.
Changing your password ends your other sessions. Accounts that sign in with **Google**
don't need a separate password.

## Two-factor protection

- **Email code:** If you have no other method, FriendMap sends you a
  **6-digit code** by email when you sign in.
- **Authenticator app (TOTP):** If you set up an app, its code replaces the
  email code – this is the more secure option.
- **Passkey:** Sign in without a password using your fingerprint, face, or a
  security key. You can add and remove passkeys.

To add or remove a method, FriendMap asks you for **proof of identity**
(a code or your password).

## Active sessions

You can see your signed-in **devices/sessions** and **end** others.
Unusual sign-ins (other devices or locations) are flagged. Ending a session doesn't remotely
delete an offline copy stored on another device, but that device loses access
the next time it goes online.

## Delete your account

You can delete your account under **Profile → Account**. First, a
**preview** shows what will happen to your groups and contacts:

- You can transfer **your own groups** to another person or delete them.
- Contacts in **other people's groups** are taken over by those groups' owners.
- Contacts **without a successor** are deleted.

Deletion is permanent and is confirmed with your password (Google accounts
have no password field).

:::note
Google requires a public way to delete accounts for the app: It's available at
`friendmap.ch/delete-account` and describes how to delete your account in the app and
by email.
:::
