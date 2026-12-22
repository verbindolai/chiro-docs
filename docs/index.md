# What is chiro?

chiro is a document management system for your personal documents. It is built on plain files and has an access and permission system for AI agents.

You run it on your own server and use it to archive letters, bills, contracts, statements and notes. chiro reads scans with OCR, suggests where a new document belongs and makes the whole archive searchable. This works without an AI account.

![The Vault page showing folders and recent documents in the sample archive](/images/vault-light.png){.light-only}
![The same sample archive in dark mode](/images/vault-dark.png){.dark-only}

<p class="caption">The sample archive that comes with chiro. All documents in it are made up.</p>

There are three areas that chiro focuses on.

## Working with AI agents

Agents are very useful when you work with a large collection of documents. They can find a letter from three years ago, compare bills or collect what you need for your tax return. At the same time, your documents contain private information that you may not want to send to an AI provider.

chiro therefore sits between the agent and your documents. For each agent you decide which documents it can see, whether personal details are removed first, and which documents it can only read after you have approved it. [Permissions and access](./security/index.md) explains how this works and where its limits are.

## Plain files and folders

chiro uses the file system as the source of truth. Your documents stay the PDFs, images and Markdown files they are. They are kept in readable folders that follow the [Johnny.Decimal](https://johnnydecimal.com/) system, and next to each PDF or image is a small Markdown file with its date, sender, tags and your notes.

This allows you to browse your archive in a file manager, open it in Obsidian and back it up with any tool you like. If you stop using chiro one day, there is nothing to export, because the files are already there. The only exception are documents that you choose to [encrypt](./security/encryption.md). You need your recovery key to open those.

[The vault](./vault.md) describes the folders and files in more detail.

## Changes that you approve

Agents can do more than read. If you allow it, an agent can also suggest changes to your archive, for example to rename a document, move it to another folder or add tags.

An agent never makes these changes itself. It hands in a plan that lists every change, and you apply or reject it. See [Inbox and plans](./filing.md).

## Where to start

[Install chiro](./install.md) and choose the starter folders if you just want to try it out. If you already use another document manager, [the comparison](./compare.md) may help you decide.

This guide describes the [main branch](https://github.com/verbindolai/chiro) of chiro. Some features may not be part of the [latest release](https://github.com/verbindolai/chiro/releases/latest) yet.
