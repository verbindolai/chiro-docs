# Permissions and access

Suppose you want to compare your electricity bills from the last two years. This is a good task for an AI agent, so you could simply give it access to the folder where you keep the bills. The problem is that this folder may also contain your lease, your bank details and the letters from your landlord. The agent could read all of it and send it to its AI provider.

With chiro, the agent doesn't get access to the folder. It connects to chiro and asks for the documents it needs, and chiro decides for each request what the agent gets.

## How it works

There are two settings that you need to know:

- Every document has a **tier**, which says how sensitive it is. By default there are four: Open, Redacted, Ask and Sealed. You usually set the tier for a whole folder.
- Every agent is a **client** with its own token and its own **tier limit**. The client only sees documents up to this tier. For everything above it, chiro acts as if the document didn't exist.

Clients can be local or cloud. A local client uses a model on your own machines, a cloud client sends its data to a provider. A cloud client gets less, because the text leaves your control.

As an example, this is who can read an electricity bill in the Redacted tier with the default settings:

| Who | What they get |
| --- | --- |
| You, signed in to the web app | The original bill and your notes |
| A cloud client with the limit Open | Nothing, the bill isn't listed |
| A cloud client with the limit Redacted | The text, with the personal details that chiro recognized replaced |
| A local client with the limit Redacted | The full text |

chiro writes every request to an audit log before it answers. If it can't write to the log, the client gets no answer.

The chat in the web app follows the same rules as any other client.

[Tiers and redaction](./tiers.md) describes the tiers in detail, and [How a request is checked](./gateway.md) follows a single request from the search to your approval.

## What chiro protects against

If an agent can reach your documents only through chiro, then:

- it can't find or read documents above its tier limit
- it doesn't get the text of an Ask document before you have approved it
- it can't change anything in the vault without a [plan that you apply](../filing.md#plans)
- it has to wait for your approval once it has requested an unusual number of documents

This also applies when an agent has been tricked, for example by [instructions hidden in a document](./injection.md). It can't get more out of chiro than you allowed.

## What chiro can't protect against

### Direct access to the files {#direct-file-access}

chiro can only enforce your permissions if the requests go through chiro. No agent should therefore have direct access to the vault. It doesn't matter whether the agent runs on the same machine or reaches it remotely, for example over SSH or a network share. An agent that can open the files reads the originals, without redaction, without an approval and without an entry in the audit log.

The same applies to copies of your documents. Think of downloads, mounted backups, chiro's data folder and [mirrors](../backups.md#mirrors).

A coding agent that runs under your user account can usually open every file that you can open. If the vault or a copy of it is on that machine, run the agent under a separate account or in a container that has no access to those folders.

### Computer and browser use

Some agents can control your screen or your browser. If such an agent can use a browser in which you are signed in to chiro, it sees what you see. That means documents of all tiers, without redaction. It could also approve its own requests. chiro can't tell the difference between you and the agent in this case.

Don't let an agent control the browser or the device on which you are signed in to chiro. Encrypted documents are safe from this only for as long as they are locked.

### Mirrors

A mirror brings documents to another device, where chiro can no longer check who reads them. Files in a [folder mirror](../backups.md#folder-mirrors) are originals that any program on that device can open. [Device mirrors](../backups.md#device-mirrors) are encrypted, but an agent that controls the device may still get to a document while it is unlocked.

Only mirror the areas you need, and choose the tier limit with the agents on that device in mind.

### Mistakes in the redaction

chiro recognizes personal details automatically, and it can [miss some of them](./tiers.md#limits-of-redaction). Use Ask if you want to read the text before it is sent, and Sealed for documents that no agent should ever get.

### Text that a client already has

You can revoke a client's token at any time, and chiro then stops answering it. This doesn't delete the text that the client or its AI provider has already received.

### A compromised server

Whoever controls the server controls chiro. They can read every document that isn't encrypted. They could also change the web app so that it sends them an [encrypted document](./encryption.md) the next time you unlock it.

## Reporting a security issue

If you find a way around these rules, please [report it privately](https://github.com/verbindolai/chiro/blob/main/SECURITY.md) and don't include real documents.
