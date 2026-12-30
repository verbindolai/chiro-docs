# The vault

The vault is the folder that contains your archive. This is what it looks like with a single bank statement in it:

```text
Vault/
├── 00-09 System/
│   ├── 01 Chiro/
│   └── 02 Inbox/
├── 10-19 Finance/
│   └── 11 Banking & investments/
│       └── 11.01 Current account/
│           ├── 2026-03-31 Bank statement.pdf
│           └── 2026-03-31 Bank statement.pdf.md
├── .chiro/
└── .trash/
```

## Folders

The folders follow [Johnny.Decimal](https://johnnydecimal.com/), a system that gives every folder a number. There are three levels:

- **Areas** such as `10-19 Finance` are the broadest level.
- **Categories** such as `11 Banking & investments` divide an area.
- **ID folders** such as `11.01 Current account` contain the documents.

chiro recognizes a folder by its number. You can change the name after the number whenever you like.

## Notes files

Every PDF and image has a Markdown file next to it, which chiro calls its notes file. It has the same name with `.md` added. At the top it contains the metadata: an id, the hash of the file, the date, the sender, the type and the tags. Below that is a link that shows the document in Obsidian, and a section for your own notes.

Markdown documents don't need a separate notes file. They contain their metadata themselves.

## Folder settings

Folders can have a note too. It contains settings that apply to everything inside the folder. You change them in **Vault**, in the settings of the folder:

- **Tier** sets the [tier](./security/tiers.md) for all documents in the folder. A folder inside another one can only have a stricter tier.
- **On hold** protects the documents. A client can't move them to the trash, and chiro doesn't delete them for good.
- **Days in the trash** is how long deleted documents are kept.
- **No OCR** leaves scans as they are. You can't search their text then. This is useful for long scans that you don't need to search.
- **Search titles and tags only** leaves the text of the documents out of the search. You still find them by title, sender, type, folder and tags. This is useful for books.
- **Quick injection check only** makes the check for [prompt injection](./security/injection.md) faster, but it finds less. Use it only for documents you trust, such as books you bought.
- **Leave out of backups** keeps the folder out of new [backups](./backups.md#backups). Backups you already have still contain it.

## What chiro stores where

| Location | Contents |
| --- | --- |
| `00-09 System/01 Chiro/` | Your policies and filing rules, the list of clients, a record of how good the inbox suggestions were (without titles or text), the journal, the undo log and the audit log |
| `00-09 System/02 Inbox/` | New documents that you haven't filed yet |
| `.trash/` | Documents you moved to the trash, until chiro deletes them for good |
| `.chiro/` | The search index, previews and other data that chiro can rebuild. Plans that are still waiting are also here and are lost if you delete the folder |
| Data folder, outside the vault | Passkeys, sessions, chats, backup settings, saved keys and passwords, and the folders of your mirrors |

## Check the vault

The **Doctor** page checks once a day whether your vault is in order, and you can start a check yourself with **Check now**. It looks for damaged or missing files, for documents that you have twice and for PDFs with [hidden content](./security/injection.md#if-a-document-was-flagged). The check itself doesn't change anything.

What it finds is sorted by urgency. Look at **Fix this first** right away, because a document there may be damaged or unprotected. Under **For you to decide**, nothing is lost. The [doctor guide](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#the-doctor) explains what you can do in each case.

## Editing files directly

You can open and read the files with any program. For changes, use the chiro web app or a [mirror with write-back](./backups.md#write-back). If you edit a file directly in the vault, the change takes effect right away and you don't get a plan to review.

The complete format is described in the [vault format reference](https://github.com/verbindolai/chiro/blob/main/docs/vault-format.md).
