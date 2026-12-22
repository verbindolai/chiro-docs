# Encryption

By default, all documents in the vault are normal files that anyone with access to the disk can open. You can have chiro encrypt the documents in the last tier, which is called Sealed by default. Afterwards even the server can't open them. You unlock them in your browser with a passkey, or with your recovery key.

This protects the documents if somebody gets a copy of the disk, the vault folder or a backup.

Encryption is not part of release 1.5.0. If your version supports it, there is an **Encryption** page in the web app.

## Before you turn it on

- **You can lose documents.** If you lose the recovery key and every passkey that can unlock, nobody can open the encrypted documents anymore. A backup doesn't help, because the documents are encrypted there too.
- **chiro can't read encrypted documents.** You can find them by title, sender, date, folder and tags, but not by their text. There is no OCR and no preview image.
- **Names and notes are not encrypted.** This includes file names, folder names, titles, senders, tags and your own notes. Don't write anything secret there.
- **chiro needs its own host name.** Other web apps on the same host name or a subdomain could use your passkey to get to the key. If you can't avoid this, unlock with the recovery key only.

## Turn on encryption

1. Sign in with a passkey and open **Encryption**. chiro checks whether your passkey can unlock documents. Not every passkey can. If yours can't, you can still use the recovery key.
2. Save the recovery key. It is shown only once, as 24 words and as a file. Both are the same key. Keep it outside the server, for example on paper or in a password manager.
3. Enter the words that chiro asks for and confirm with your passkey.
4. Choose **Encrypt them…** to create a plan for the documents that are already in the tier, then review and apply it.

From then on, a document is encrypted when you file it into this tier. Until then it is a normal file, because uploads and scans arrive unencrypted.

Older copies are not changed. Earlier backups, exports and chats may still contain the text of a document that you encrypt now.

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
