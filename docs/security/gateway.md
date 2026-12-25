# How a request is checked

This page follows a single request through chiro. In the example, a cloud client with the tier limit Ask looks for a payslip.

## The client searches

The client searches for "March payslip". chiro looks for matching documents and removes everything the client isn't allowed to see. This includes all Sealed documents and all documents above the client's [tier limit](./tiers.md). If the client asks for a hidden document by its id, it gets the same answer as for an id that doesn't exist.

The payslip is in the Ask tier, so it is listed, but only with its id, type, date, folder and title. Personal details in the title are redacted for a cloud client. If you don't want the title to be shown at all, set `ask_search_metadata` to `minimal` under **Policies**.

## You approve the request

When the client asks for the text of the payslip, chiro doesn't answer yet. You get a request under **Approvals**, and a notification on your phone if you have [set that up](../reference/index.md#optional-services). If the request comes from a chat in the web app, you can answer it right in the conversation.

![An approval request showing the text a cloud client would receive](/images/approval-phone.png)

The request shows which client is asking and the exact text it would get. If you choose **Allow once**, the client gets this text the next time it asks. Later requests need a new approval.

If a client asks for several documents, they are in one card, each with a checkbox. Your answer counts for the selected documents, and the others keep waiting. Flagged documents and requests for single values always have their own card.

You can also allow the client for an hour. It can then read every document up to its tier limit without asking. Flagged documents still need your approval, and a document you denied stays denied. **Approvals** shows how long the hour lasts, and **End now** ends it early.

The approval doesn't change the document, so the payslip stays in the Ask tier.

## Other reasons for an approval request

Sometimes you get a request for a document that isn't in the Ask tier. The request tells you the reason:

- **The document was flagged.** chiro found hidden text, JavaScript or something that looks like [instructions for an AI model](./injection.md).
- **The client requested a lot.** By default a client can read 50 documents or about 2 MB of text per hour. After that, chiro asks you for every further document. This is called the bulk brake, and you can change the limits under **Policies**.
- **The client wants to see a redacted value.** A client can ask for single values, for example an IBAN. This is off by default and you turn it on for each tier under **Policies**.

## Looking up what a client did

Open **Clients** and select a client to see its requests. The complete audit log is in the vault under `00-09 System/01 Chiro/audit/`. It can contain text from your documents, so treat it as carefully as the documents themselves.
