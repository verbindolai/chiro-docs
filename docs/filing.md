# Inbox and plans

New documents arrive in the inbox. There you check what chiro found out about them and file them into the archive.

## Add documents

Open **Inbox** and choose **Add files** or **Photo**. There are a few other ways as well:

- **Other files:** **Add files** also takes files that chiro can't read, for example a spreadsheet or an archive. chiro only knows their name, so it can't warn you about sensitive content. Choose the folder for them yourself.
- **From a phone:** Install chiro on your home screen. On Android, you can then share a PDF or image from another app with chiro. This isn't possible on an iPhone, so use the file picker or the camera in the inbox there.
- **From a scanner:** Let the scanner save its files to the inbox folder on the server.
- **From a mirror:** Put the file into the mirror's [`Inbox` folder](./backups.md#adding-documents-from-a-mirror).
- **From an agent:** You can [allow a client](./reference/mcp.md#add-documents-to-the-inbox) to add documents.

## File a document

chiro reads scans with OCR in the background. It then suggests a title, a date, a sender and a folder. The suggestions are based on simple rules and on how you filed similar documents before. You can also have an AI model check them, but this is off by default because it [sends data to a provider](./search.md#what-is-sent-to-a-provider).

OCR reads German and English. For another language, [add it to the image](./reference/index.md#common-settings).

![The sample inbox with a scanned document and suggested filing information](/images/inbox.png)

Check the suggestion, correct it if necessary and file the document. Pay attention to the folder, because it usually also decides the [tier](./security/tiers.md) and with that which agents can read the document.

## Plans

A plan is a list of changes that chiro is about to make, for example renaming a document, moving it and adding a tag. Nothing changes until you choose **Apply**. If you choose **Reject**, everything stays as it is.

![Two proposed changes in the Plans page of the sample archive](/images/plans.png)

Plans can come from chiro, from you, from an agent or from a [mirror with write-back](./backups.md#write-back). You find all of them under **Plans**. Only you can apply them. A plan expires after 24 hours.

If several plans are waiting, you can apply your own together. Plans from an agent have to be applied one by one, so that you look at each of them.

A plan is always applied completely or not at all. If a document was changed after the plan was made, chiro doesn't apply the plan and you need a new one.

## Undo a change

You can undo a plan after you applied it. chiro then creates a new plan that reverses the changes, and you apply that one as well. In a few cases a step can't be reversed. For example, chiro removes the old text of a document from its undo log when the document is encrypted.

## Trash

Documents that you move to the trash are kept for 30 days by default. After that, chiro deletes them for good and you can only get them back from a [backup](./backups.md#backups). You can change the number of days in the [folder settings](./vault.md#folder-settings).

Documents on hold are not deleted, even when you empty the trash. Agents can't see anything in the trash.

When you restore a folder that you deleted, or one of its documents, the folder comes back with its settings.
