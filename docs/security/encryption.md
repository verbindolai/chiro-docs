# Encryption

By default, all documents in the vault are normal files that anyone with access to the disk can open. You can have chiro encrypt the documents of certain tiers. Normally this is only the last tier, which is called Sealed by default. Afterwards even the server can't open these documents. You unlock them in your browser with a passkey, or with your recovery key.

This protects the documents if somebody gets a copy of the disk, the vault folder or a backup.

Encryption is not part of release 1.5.0. If your version supports it, there is an **Encryption** section on the **Policies** page of the web app.

## Before you turn it on

- **You can lose documents.** If you lose the recovery key and every passkey that can unlock, nobody can open the encrypted documents anymore. A backup doesn't help, because the documents are encrypted there too.
- **chiro can't read encrypted documents.** You can find them by title, sender, date, folder and tags, but not by their text. There is no OCR and no preview image.
- **AI clients don't see encrypted documents.** This is true for every tier, so if you encrypt documents in a more open tier, your clients lose access to them completely, including the title. Mirrors don't get them either.
- **Names and notes are not encrypted.** This includes file names, folder names, titles, senders, tags and your own notes. Don't write anything secret there.
- **chiro needs its own host name.** Other web apps on the same host name or a subdomain could use your passkey to get to the key. If you can't avoid this, unlock with the recovery key only.

## Turn on encryption

1. Sign in with a passkey and open **Policies**. Every tier there has an **Encrypt** box, and only the last tier has it ticked. If you want to encrypt other tiers too, tick them and save.
2. Choose **Turn on encryption…** below the tiers. chiro checks whether your passkey can unlock documents. Not every passkey can. If yours can't, you can still use the recovery key.
3. Save the recovery key. It is shown only once, as 24 words and as a file. Both are the same key. Keep it outside the server, for example on paper or in a password manager.
4. Enter the words that chiro asks for and confirm with your passkey.
5. Open the **Encryption** page and choose **Encrypt them…**. This creates a plan for the documents that are already in these tiers, which you review and apply.

From then on, a document is encrypted when you file it into one of these tiers. Until then it is a normal file, because uploads and scans arrive unencrypted.

Older copies are not changed. Earlier backups, exports and chats may still contain the text of a document that you encrypt now.

If you tick or untick **Encrypt** for a tier later, chiro creates a plan that encrypts or decrypts its documents. Nothing changes for these documents until you apply it.

The **Encryption** page also shows which passkeys can unlock, and you can turn encryption off there. You have to decrypt all documents first.

To let another passkey unlock, choose **Let this passkey unlock…** there. chiro first asks for a passkey that already can or for the recovery key, and then for the new passkey. With **Test recovery key…** you can check whether the copy you saved is the right one.

## Read an encrypted document

Open the document and choose **Unlock to view**. It is only decrypted in your browser. If you leave **Keep unlocked in this tab** ticked, chiro doesn't ask again until 5 minutes after you last used it, and every page shows **Unlocked in this tab** with a **Lock** button.

If you move a document to a tier without encryption, chiro decrypts it as part of the plan. This needs your passkey or the recovery key too.

## Open a document without chiro

chiro uses the open format [age](https://age-encryption.org/). With the age tool and the recovery key file you can open your documents on any computer:

```bash
age -d -i chiro-recovery-key.txt -o letter.pdf letter.pdf.age
```

The new file `letter.pdf` is not encrypted, so delete it when you no longer need it.

## If you lose a device

Remove its passkey under **Passkeys** in the web app. The key of the vault stays the same when you do this. If somebody else might be able to use the passkey, you should also create a new key. To do that, decrypt all documents, turn encryption off and turn it on again. The [encryption guide](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#encryption) describes this and other cases.

## The three keys

chiro uses three different keys. Keep an offline copy of each one that you use.

| Key | What you need it for |
| --- | --- |
| Master key | Opens the passwords and API keys saved in chiro, and the list of known secrets |
| Backup password | Opens your backups |
| Recovery key | Opens encrypted documents, also the ones in a restored backup |

## What encryption doesn't protect against

The web app that unlocks your documents comes from your server. Somebody who controls the server could change it and read a document the next time you unlock it. Encryption also doesn't help on a device where the documents are already unlocked.
