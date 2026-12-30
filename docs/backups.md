# Mirrors and backups

Mirrors and backups both create copies of your documents, but they are meant for different things. A mirror lets you use your documents on another device. A backup lets you get them back after you lost them or changed them by mistake.

## Mirrors

A mirror is a subset of your vault that is kept up to date on another device. There are two types: folder mirrors and device mirrors.

Please keep in mind that every mirror copies documents to a place that chiro doesn't control. The [permissions you set up for AI agents](./security/index.md) apply to requests that go through chiro. They don't apply to an agent that can open the mirrored files itself.

### Folder mirrors

For a folder mirror, chiro creates a second folder on the server that has the same structure as your vault but only contains the documents you selected. You choose the areas and the highest [tier](./security/tiers.md) that may be included. You can then sync this folder to wherever you want with a program such as Syncthing or rclone. chiro doesn't do this step for you.

This is useful if you want to open your documents in other programs, for example in Obsidian on your laptop, and still have them stay in sync with chiro.

To create one, open **Mirrors**, choose **Add a folder** and select the areas and the tier limit. The page then shows you the folder to sync. The [mirror setup guide](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#mirrors) contains the settings for Syncthing and rclone.

**The files in a folder mirror are the originals and they are not encrypted.** A document in the Redacted tier still contains your bank details, and a document in the Ask tier can be opened without your approval. Anyone who can read the folder can read the documents, and so can an agent on that device.

Documents in the last tier, which is called Sealed by default, are never copied to a folder mirror. This is also the tier that chiro [encrypts](./security/encryption.md) when you turn encryption on, so encrypted documents don't end up in a folder mirror either. For device mirrors you decide this yourself, as described below.

#### Write-back

By default a folder mirror only works in one direction. If you change or delete a file on your laptop, chiro restores the version from the vault. Changed files are not lost. chiro puts them aside in the mirror's `Changed` folder if they are Markdown, and in its `Inbox` folder otherwise.

If you turn on write-back for a mirror, chiro turns your changes into [plans](./filing.md#plans). They only take effect on the vault after you apply them. This works for:

- changes to Markdown documents and to the metadata and notes in a notes file
- documents that you move or rename
- documents that you delete, which chiro proposes to move to the trash
- conflict copies of notes files and Markdown documents, which a sync program creates when two devices changed the same file

Changes inside a PDF or an image don't come back as a plan.

Your sync program has to send changes back to the server for this. In Syncthing, for example, both sides have to be set to **Send & Receive**.

#### Adding documents from a mirror

Every folder mirror has an `Inbox` folder. If you put a file there, it shows up in chiro's inbox shortly after it was synced. This also works without write-back.

### Device mirrors

::: info Preview
Offline access is a preview. To use it, set `CHIRO_OFFLINE_PREVIEW=on` in chiro's `.env` file and run `docker compose up -d`.
:::

A device mirror lets you read documents on a phone or computer without a connection to your server, for example when you travel. The documents are stored in the browser or in the installed chiro app, and they are read-only.

To create one, open **Offline access** in chiro on the device itself and choose **Set up this device**. You select the areas and the highest tier, just like for a folder mirror. If you choose **Only titles and details**, the files stay on the server and you need a connection to open them. Keep chiro open until the page says **Ready offline**.

chiro only stores documents if the browser promises not to delete them by itself. Chrome promises this to installed apps. If chiro refuses the setup, install it as an app, open it from its icon and try again.

When chiro can't reach your server, it opens the offline documents instead. You unlock them with your passkey. If the connection is slow, you don't have to wait for this and can choose **Open offline documents** on the loading page.

The device only syncs while chiro is open and unlocked on it, so a device you haven't used for a while shows older versions until the next sync.

#### When the documents are gone

The documents can still be lost, for example when you clear the browser's data for chiro or uninstall the browser. Your vault doesn't change. If chiro notices the loss, it tells you and offers to set the device up again, and **Mirrors** shows the device with **Documents deleted**. If all of chiro's data in the browser was cleared, chiro can't notice this. **Offline access** then lists the devices that you already set up. Set yours up again and retire the old entry under **Mirrors**.

Sometimes the documents are still there, but the browser can't open its storage. chiro then shows the browser's error message. Close chiro completely and open it again, or restart the device, before you remove anything.

#### Choosing the tiers

Under **Policies**, every tier has a box **Offline access**, which you see when you choose **Edit** on the tier. It is on for all tiers except Sealed, and you can change it for each of them. When you turn it off, your devices delete the documents of this tier at their next sync. When you turn it on again, open **Offline access** on each device, choose **Change selection** and save it, so that the device adds the documents.

The box is only about devices with offline access. A folder mirror ignores it and copies every tier up to its own limit.

#### Encrypted documents

If a tier is allowed offline, its [encrypted](./security/encryption.md) documents are stored on the device too. They have a lock in the list, and chiro asks for your passkey again every time you open one. So if you hand someone your unlocked phone, they can see the titles, but they can't open these documents.

This needs a passkey that can unlock your encrypted documents. You can check this under **Encryption**.

#### Passkeys that work offline

The passkey has to support a feature called PRF, and not every provider does. You can find out with **Test this device first** on the same page. It stores a sample ticket that you can open in airplane mode. If your passkey doesn't work, add one from another provider under **Passkeys**.

#### Sharing files from other apps

You can also share files from other apps to chiro on a device with offline access. With a connection, you add them to the inbox right away, without unlocking your documents. If you leave the page first or have no connection, the files wait encrypted on the device until you unlock your documents and add them.

#### How the documents are protected

The documents are stored encrypted, and only your passkey unlocks them. They are the originals, so a Redacted document still contains all its data. The encryption protects them when somebody gets hold of the stored files. It doesn't protect them from an agent that controls the unlocked browser, because the agent sees the same documents as you do. An agent with control over the operating system could in theory also read decrypted documents from memory.

### Removing a mirror

When you no longer need a mirror, retire it under **Mirrors**. chiro then stops updating it. The copies of a folder mirror stay on your other devices, so delete them there as well. A device with offline access deletes its documents by itself the next time it reaches your server.

If you lose a device with offline access, retire it and remove its passkey under **Passkeys**. As long as the device stays offline, its documents remain on it, protected by the passkey.

## Backups

chiro backs up your vault with [restic](https://restic.net). It creates a snapshot every night, and from each snapshot you can restore the complete vault or a single document as it was at that time. By default chiro keeps the snapshots of the last 7 days, 5 weeks, 12 months and 5 years.

You can use several targets at once: another disk, a REST server, S3-compatible storage, or a cloud service such as pCloud or Google Drive through rclone.

### Set up a backup

1. Open **Backups** and set a password under **For every target**. Do this before you add the first target. Without a password, anyone who can read the backup can read your documents. If you want to set or change it later, you have to [give each target the new password](https://github.com/verbindolai/chiro/blob/main/docs/install.md#restoring-and-a-password-added-later) as well, otherwise its backups fail.
2. Save the password somewhere outside the server. You can't restore a backup without it, and chiro won't show it to you again.
3. Add a target. Use at least one that is not on the same disk as the vault. A disk has to be [mounted into the container](https://github.com/verbindolai/chiro/blob/main/docs/install.md#6-backups) first.
4. Wait for the first snapshot and check that the page doesn't show an error.

### What a backup contains

A backup contains the whole vault, including the System area and the trash. The `.chiro` folder is left out because chiro can rebuild its index. To exclude another folder, turn on **Leave out of backups** in its [settings](./vault.md#folder-settings), or list patterns in `00-09 System/01 Chiro/backup.ignore`.

Encrypted documents stay encrypted in the backup. After a restore you still need your recovery key or a passkey that can unlock them.

**The data folder is not part of the backup.** It contains your passkeys, chats, backup settings and saved passwords. On a new server you have to set these up again. Keep offline copies of the [keys you need for this](./security/encryption.md#the-three-keys).

### Test a restore

chiro tests your backups by itself. After the first snapshot and then every 30 days, it restores the latest snapshot into a temporary folder and compares every document with the hash in its notes file. You can also start this yourself with **Test a restore** in the menu of a target. The server needs enough free space for a second copy of the vault.

In addition, restic checks the stored data for damage every 7 days. You can change both intervals on the **Backups** page.

If you need to restore a backup for real, [restore it into an empty folder](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#restoring) and look through it before you replace your vault.

### Turn off or remove a target

When you turn off or remove a target, chiro stops sending backups there. The backups that are already stored there stay. If you add the same target again later, chiro continues with them.

## Mirrors compared to backups

| | Mirror | Backup |
| --- | --- | --- |
| Purpose | Use documents on another device | Get documents back after a loss or a mistake |
| Contents | The areas and tiers you select | The whole vault, including Sealed |
| Older versions | No, only the current version | Yes, one per snapshot |
| When you delete a document | It disappears from the mirror too | It stays in older snapshots for as long as they are kept |
| How you open it | As normal files, or in the chiro web app for a device mirror | After restoring it with restic |

A mirror doesn't replace a backup. If you delete a document or change it by mistake, the mirror takes over that change with the next sync.
