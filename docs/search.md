# Search and chat

You can search your archive yourself, or you can ask an AI model about it in the chat. The search works without a model.

## Search

Press **Ctrl K** or **⌘ K** and enter a name or a few words. chiro searches the metadata and the text of your documents. In **Vault** you can also filter by folder, date, tag, type or tier.

If you can't find a scan by its text, OCR may not have finished yet. For an [encrypted document](./security/encryption.md), chiro can only search the title, the sender, the tags and other metadata.

### Search by meaning

By default chiro looks for the words you enter. It can also find documents that are about the same thing but use different words. For this you need the [`ollama` service](./reference/index.md#optional-services), which runs on your server, so your documents aren't sent anywhere.

## Chat

In the chat you can ask questions such as "How much more electricity did I use this year than last year?". A model then searches your archive, reads the documents it needs and answers.

To set it up:

1. Open **AI providers** and add the key for your provider. Anthropic is already in the list. You can add others, including a model on your own machine.
2. Open **Clients** and add a chat. Choose the provider and a model. The model has to support tool calls.
3. Check the [tier limit](./security/tiers.md) of the chat. A new chat sees documents up to Ask, and you still have to approve each Ask document.

You can now ask your question under **Chat**. If it is about a certain document or folder, open it and choose **Ask in chat**, so that the model knows where to look.

**Chat** always opens a new conversation. You find the earlier ones under **Conversations**. If your window is wide enough, **Open beside** keeps the chat in a column next to the other pages, so that you can go on using chiro while the model answers.

A chat has the same restrictions as any other client. If it needs your approval for a document, you can answer directly in the conversation, also for several documents at once. Below each answer you see which documents the model received, which makes it easier to check the answer.

A chat can also suggest changes to your archive. They wait as [plans](./filing.md#plans) until you apply them. You can turn this off under **Clients**.

### Limit the costs

Under **AI providers** you can set a monthly budget in million tokens. It counts what is sent and what comes back, for all chats and the filing suggestions together. When it is used up, chiro doesn't start new requests to this provider until the next month.

If you enter the provider's prices as well, chiro shows an estimate of the costs. The actual bill can be different.

## What is sent to a provider

If you use a model from an AI provider, some data leaves your server.

**In the chat**, the provider receives your question, the previous messages of the conversation and everything the model requested from chiro. chiro redacts the documents, but not what you type. If you write your IBAN into a question, the provider receives it.

**For filing suggestions**, if you turned on the AI model for them, the provider receives your folder names, some file names from each folder as examples, and the file name and a short excerpt of the new document. Personal details are redacted first. From a Sealed area or category it only receives the name of that area or category, not the folders and files in it. A new document that chiro itself would file in a Sealed folder is not sent, and neither is one that a [filing rule](./filing.md#filing-rules) puts there. You find this setting under **Clients** as well.

## What is stored on your server

- **Conversations** are in the data folder. They can contain text from your documents. chiro deletes them 7 days after the last message, and you can change this.
- **Requests to a provider and its answers** are kept for 30 days in `.chiro/sent/`, so that you can see what was sent. The setting is called `keep_sent`.

How long the provider stores your data depends on the provider.
