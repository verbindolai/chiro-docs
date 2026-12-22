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

Folders can have a note too. Its settings apply to everything inside the folder. You can use it, for example, to set the [tier](./security/tiers.md) for a whole area.

## What chiro stores where

| Location | Contents |
| --- | --- |
| `00-09 System/01 Chiro/` | Your policies, the list of clients, the journal, the undo log and the audit log |
| `00-09 System/02 Inbox/` | New documents that you haven't filed yet |
| `.trash/` | Documents you moved to the trash, until chiro deletes them for good |
| `.chiro/` | The search index, previews and other data that chiro can rebuild. Plans that are still waiting are also here and are lost if you delete the folder |
| Data folder, outside the vault | Passkeys, sessions, chats, backup settings, saved keys and passwords, and the folders of your mirrors |

## Editing files directly

You can open and read the files with any program. For changes, use the chiro web app or a [mirror with write-back](./backups.md#write-back). If you edit a file directly in the vault, the change takes effect right away and you don't get a plan to review.

The complete format is described in the [vault format reference](https://github.com/verbindolai/chiro/blob/main/docs/vault-format.md).
