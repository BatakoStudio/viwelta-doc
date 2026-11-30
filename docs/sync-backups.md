---
title: iCloud sync and backups
---


Sync keeps your current data up to date across devices. Backups preserve a previous state that you can restore. Open **Settings → Sync & backups** to inspect both.

## Sync

Use the same iCloud account on your devices, allow the app to use iCloud, and connect to the network. **Sync now** requests a sync; check the last-sync time and status afterward. Safari and the OS can delay background work, so another device does not necessarily update immediately.

Favorites, shortcuts and layouts, templates, hidden-element rules, tag settings, site settings, reading preferences, and global panel preferences are included in the saved data. Privacy-mode activation is local to the device; its selected hidden tags sync. Temporary reading text and playback state are not part of the saved content.

【画像：English Sync & backups screen showing last synced time, Sync now, and upload-pending state】

| Status | What it means |
|---|---|
| Sign in to iCloud | Local data remains available; sign in to use cloud sync |
| Upload pending / sync pending | Local changes are saved and await a successful sync |
| iCloud storage full | Free space in iCloud, then retry |
| Account changed | Sync pauses to protect the previous account's data; sign back into that account to resume |

## Create and manage backups

Choose **Create manual backup**, optionally giving it a name. The list shows manual and automatic backups, creation information, counts, and whether the backup is saved to iCloud or pending upload. Rename a manual backup to make it recognizable.

Automatic backups retain up to **20** backups. Manual backups have no count limit in the app, but device/iCloud capacity and upload-size limits still apply. Automatic backups are also made before restores and domain changes. Do not treat the automatic list as permanent archival storage.

【画像：English backup list with manual/automatic labels, names, counts, cloud status, and restore/delete controls】

## Restore or delete

1. Choose the backup to restore and review its details.
2. Select **Restore** and read the confirmation: restoration affects the shared state across devices.
3. Confirm. The current state is backed up first.
4. Wait for completion and sync other devices to receive the restored state.

Restoring is not just adding missing items: it replaces the saved state with that backup. Invalid/unverifiable backup data is rejected and the current data is kept. A backup that is too large to upload remains local; it is not available elsewhere until uploaded successfully.

Deleting a backup removes that backup from the shared backup collection after sync. It does not undo a completed restore. Deleting an item from the current favorites list does not remove it from older backups; delete relevant backups too if you want to remove those retained copies.

## Backup tabs and details

Switch between **Manual** and **Automatic** to see the corresponding backups. Expand a backup's row to inspect favorite/shortcut counts and its actions; the row also shows the originating device and iCloud upload state. **Only manual backups can be renamed**. Enter a nonempty name of at most 100 characters and Save, or Cancel to keep the existing name. Creating a manual backup with an empty optional name is allowed.

Restore and Delete each show a separate confirmation and can be canceled. Automatic backups may be labeled Before restore or Before domain changes, explaining why they were created. Deleting an automatic backup does not disable creation of future backups. While a data operation is processing, controls are disabled to avoid overlapping requests.

Sync is attempted periodically while the extension can run; the OS controls its execution opportunities. Automatic periodic backups are change-based, so an unchanged state need not produce another backup on every interval. Neither sync nor backups should be treated as a guaranteed wall-clock job while Safari is closed.
