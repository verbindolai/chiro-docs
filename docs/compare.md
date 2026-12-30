# chiro and other document managers

There are several good document managers that you can host yourself or run on your own computer. This page describes what some of them do better than chiro, so that you can pick the one that fits.

chiro is made for one person. If several people need their own accounts, use Paperless-ngx or Docspell.

| What you need | A good choice |
| --- | --- |
| Plain files on disk, and control over what each AI agent can see | [chiro](#chiro) |
| Documents picked up from your mailbox, and accounts with different permissions | [Paperless-ngx](#paperless-ngx) |
| A shared archive organized by people, organizations and tags | [Docspell](#docspell) |
| Rotating, reordering and merging scanned pages | [Papermerge](#papermerge) |
| A Mac app with a matching app for iPhone and iPad | [DEVONthink](#devonthink) |

## chiro

In chiro, a document and its [notes file](./vault.md#notes-files) are next to each other in a normal folder. AI agents get the text of a document through chiro and don't need access to the folder. You decide [what each agent can see](./security/index.md), and it can only suggest changes that you then approve.

chiro doesn't fetch documents from your mailbox, and the web app needs a connection to your server for almost everything. To read documents without a connection, you can use a [folder mirror](./backups.md#folder-mirrors) and open the files in another program, or try the preview of [offline access](./backups.md#device-mirrors).

## Paperless-ngx

Paperless-ngx can [collect attachments from your mailbox](https://docs.paperless-ngx.com/usage/) and tag them with rules and workflows. You can create several users and groups and set for each document who can view or edit it. It also has a chat for your documents.

If you want to move from Paperless-ngx to chiro, note that chiro can import the documents but not the tags and permissions. These are stored in the Paperless-ngx database. Its [document exporter](https://docs.paperless-ngx.com/administration/) writes them to a separate file.

## Docspell

Docspell [organizes documents by their metadata](https://docspell.org/docs/), for example by the people and organizations they belong to. A household can share one collection and restrict single folders to some of its members. It can also [check a mailbox regularly](https://docspell.org/docs/webapp/scanmailbox/).

chiro uses numbered folders instead. You can still search by sender, but each document has one fixed place that you choose when you file it.

## Papermerge

Papermerge is a good choice if you often have to correct your scans. You can [rotate, reorder and merge pages](https://docs.papermerge.io/latest/user/getting-started/) in the app. Each edit creates a new version, so you can go back to an older one.

In chiro you can move, turn and cut out pages while you [photograph a letter](./filing.md#photograph-a-letter). It can't edit the pages of a document that is already in the archive.

## DEVONthink

DEVONthink is an app for the Mac. With [DEVONthink To Go](https://www.devontechnologies.com/support/faq/sync-whole-databases) you can sync your archive to an iPhone or iPad and download selected groups to read them offline.

DEVONthink also has an [MCP server](https://www.devontechnologies.com/blog/20260526-devonthink-mcp-server) for AI agents that can redact text and exclude documents. If this is your main reason for choosing one or the other, try the same task in both.

## Nextcloud and other sync tools

If you are happy with your folders and only want the same files on several computers, a sync tool such as the [Nextcloud client](https://docs.nextcloud.com/server/stable/user_manual/en/files/desktop_mobile_sync.html) may be all you need. A chiro [mirror](./backups.md#mirrors) is different in two ways: it can contain only a part of the archive, and changes from the other device only reach the vault after you have approved them.
