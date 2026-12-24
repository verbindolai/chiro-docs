# Connect an AI agent

Agents connect to chiro through MCP, a protocol that many AI apps support, for example Claude Desktop and Claude Code. In chiro, every connected agent is called a client.

Create a separate client for each app. You can then give each one different permissions, see what it requested, and disconnect it without affecting the others.

## Add a client

1. Open **Clients** and add a client.
2. Choose **Cloud client** if the app sends data to an AI provider. This is also the case for apps that run on your computer but use a model on the internet. Choose **Local client** only if the model runs on your own machines.
3. Copy the configuration into the MCP settings of your app. It contains the token of this client and is only shown once.

A new client only sees documents in the Open tier. It can't suggest changes or add documents.

Treat the token like a password. Don't put it into a Git repository or a chat.

If your app needs the values separately, the address is your chiro address followed by `/mcp`. The token is sent in this header:

```http
Authorization: Bearer <client-token>
```

There are complete examples for [Claude Desktop and Claude Code](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#ai-clients-mcp).

## Check that it works

Before you give a client access to more documents, check that your settings do what you expect:

1. Add two made-up documents and file one as Open and the other as Ask.
2. Ask the agent to find both by their title. It should only find the Open one.
3. Open **Clients** and select the client. You should see the searches there.

If the agent finds both documents, look at the tier limit of the client first. If the limit is correct, the agent probably reads the files without chiro. [Direct access to the files](./security/index.md#direct-file-access) explains how to prevent this.

## Give a client more access

To let a cloud client read documents in the Redacted or Ask tier, first [set up redaction](./security/tiers.md#set-up-redaction). Then raise the tier limit of the client under **Clients**.

There you can also allow it to propose changes and to add documents to the inbox. Its changes wait under **Plans** until you apply them, and its documents wait in the inbox until you file them. Both are explained under [MCP tools](./reference/mcp.md).

If you no longer use a client, revoke it. This can't be undone, so you would have to add it again as a new client. chiro then refuses its token, but text that the client has already received is not deleted. Revoked clients are in a separate list below the others, where you can delete them for good.
