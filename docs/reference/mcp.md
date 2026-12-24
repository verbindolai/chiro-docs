# MCP tools

These are the tools that chiro offers to a [connected client](../connect.md). A client only sees the tools it is allowed to use.

## Reading

Every client has these tools. They only return what the client's [permissions](../security/index.md) allow.

| Tool | What it does |
| --- | --- |
| `vault_info` | Describes the archive and says up to which tier the client can see documents |
| `browse` | Lists folders and documents |
| `recent` | Lists the documents that were added last |
| `search` | Searches for documents |
| `get_metadata` | Returns the metadata of a document |
| `get_document` | Returns the text of a document, if necessary after your approval |

If a document needs your approval, the client is told so and receives a link that it can show you. After you have approved the request, the client has to ask for the document again.

## Tools you have to turn on

| Tool | What it does | Where you turn it on |
| --- | --- | --- |
| `plan_changes` | Proposes changes as a [plan](../filing.md#plans) | For each client under **Clients** |
| `get_plan` | Checks whether a plan was applied or rejected | Together with `plan_changes` |
| `add_to_inbox` | Adds a document to the inbox | For each client under **Clients** |
| `reveal` | Asks for your approval to see single redacted values | For each tier under **Policies** |

A client can never apply a plan itself.

## Add documents to the inbox

With **May add to the inbox**, a client can add documents, but it can't file them. New documents wait in the inbox until you have checked them. This permission doesn't change what the client can read.

There are two ways to add a document:

- **As text:** The client sends a title and Markdown text of up to about 1 MB.
- **As a file:** chiro gives the client a link to which it can upload one file of up to 200 MiB. The link is valid for ten minutes and works once. The client needs to be able to run a command or a script for this, like Claude Code.

The client can also say what the document is: its title, folder, date, sender, type and tags. The inbox shows this as a suggestion with the name of the client, and you check it before you file the document.

From a client, chiro accepts PDFs, images, text and Markdown files. Each client can add up to 20 documents per day. A document that is already in the archive is refused. chiro doesn't download files from the internet for a client.

For safety, chiro keeps only simple formatting in Markdown from a client. The [operations guide](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#adding-to-the-inbox) has the details.
