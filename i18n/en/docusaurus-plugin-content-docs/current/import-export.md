---
id: import-export
title: Import & export
description: Import contacts from vCard or your phone's contacts and export them as vCard.
---

# Import & export

You can bring in contacts from other sources and export your contacts
again.

![Import preview with new relationships and differing details](/img/en/import-preview.png)
*For each person, the preview shows what is new and what differs from your details.*

## Import

FriendMap reads **vCard files** (.vcf) and – in the app – your device's
**phone contacts**.

1. Open the import page under **Contacts** and choose the file or your device's contacts.
2. At the top, choose which **groups** new contacts are added to.
3. In the **preview**, tick the people you want to import. The filters for new, changed,
   and unchanged people help you keep track.
4. Start the import with the button at the bottom.

![Import with group selection and filters](/img/en/import-start.png)
*Choose the groups first, then the people.*

Large files are saved **in blocks**, and a bar shows the progress. Keep the page open
while it runs. If the connection drops, **Resume import** continues where it stopped.

### People you already have

FriendMap recognizes the same person by **name, phone, and email**, even if a number is
written differently (`0` or `+41`). For each person, you choose:

- **Merge** – the existing contact is completed.
- **Create new** – a separate contact is created. This is preselected if the name is the
  same but the date of birth is clearly different.

Merging doesn't lose anything: **your existing details stay** unless you explicitly
choose **Take over**. Only empty fields, additional phone numbers and email addresses,
and a missing birth year are filled in without asking. The same phone number with and
without its country code isn't added twice.

### Relationships

If the file contains relationships, they are imported too. **New relationships** are
already listed in the preview. If you have recorded a different type between two people,
yours stays.

### People who have probably died

FriendMap lists people who would be **over 120 years old** today separately. The ones you
tick are marked as deceased. A date of death is never made up.

### Other people's contacts

If a contact belongs to someone else, it can only join your group with their consent.
After the import, **Request approval** asks for all missing permissions at once. Each owner gets only one
email.

![Import result with the button for requesting permissions](/img/en/import-result.png)
*After the import, you see what was created and completed, and where permission is missing.*

### Addresses on the map

New addresses are looked up **gradually in the background**. With many contacts, it takes
a while until all of them appear on the [map](map.md).

## Recent imports

The **Recent imports** tab shows which contacts your last five imports created and which ones
you have edited since. You can **delete** selected contacts there. This can't be undone.

![Recent imports with the newly created contacts](/img/en/imports.png)
*Contacts that were only completed are not in this list.*

In the contact list, the **Last import** filter shows only the new contacts from your latest import.

## Export

Use the **Export** tab to export contacts as **vCard** – either **one
group** or all of them. The export includes names, phone numbers and email addresses with their labels, address,
birthday, other dates, pets, relationships, and photo.

![Export as a vCard file](/img/en/manage-export.png)
*The vCard also works as a backup.*

In the app, exporting opens your device's **share dialog**, so you can pass the
file on or save it right away.

:::tip
For people without a birth year, FriendMap uses only the month and day. That keeps the
export accurate without making up a wrong year.
:::
