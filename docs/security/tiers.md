# Tiers and redaction

Every document in chiro has a tier that says how sensitive it is. Every client has a tier limit that says up to which tier it can see documents. A new client starts with the limit Open.

## The default tiers

If a document is within the client's limit, its tier decides what the client gets:

| Tier | Local client | Cloud client | Example |
| --- | --- | --- | --- |
| Open | Full text | Full text | A manual or a concert ticket |
| Redacted | Full text | Redacted text | An electricity bill |
| Ask | Full text after your approval | Redacted text after your approval | A payslip |
| Sealed | Nothing | Nothing | A medical report |

The examples are only suggestions. You decide which document goes where, and you can rename the tiers or add your own.

When you add a client, you tell chiro whether it is local or cloud. What counts is where the model runs. An app on your laptop that sends its data to a provider is a cloud client. chiro can't check this, so make sure that the setting is right.

## How chiro finds the tier of a document

You can set a tier in several places: for a folder, for a single document, or with a rule under **Policies**. A rule can say, for example, that all payslips are in the Ask tier.

If more than one of these applies, the strictest one wins. A payslip therefore stays in Ask even if you move it to an Open folder. If nothing is set, the document gets the default tier, which is Redacted in a new vault.

### Rules

A rule applies to documents with certain tags, types, correspondents or paths. You can enter several values in a field, separated by commas, and one of them has to match. `*` stands for any text, so `tax/*` matches every tag that starts with `tax/`. If you fill in several fields, all of them have to match.

A rule can set the lowest tier for these documents, and it can protect them from deletion for some years, counted from the document's date.

## Other settings

These are also under **Policies**:

| Setting | What it does |
| --- | --- |
| May ask for single values | A client can ask you to show it one replaced value, for example an IBAN. |
| Offline access | Your devices may keep documents of this tier for [offline access](../backups.md#choosing-the-tiers). |
| Default tier | The tier of documents in folders that have no tier of their own. |
| Days in the trash | After this time, chiro deletes a document for good. A folder can have its own setting. |
| Documents that wait for your approval | Whether a client's search finds them by their text, and which details it sees before you approve. Even without the text, a match can tell a client a little about the content. |
| Limits per client and hour | If a client reads more than this, you have to approve the next documents, even Open ones. For requests for single values, 0 turns them off. |
| Search model | **Always loaded** makes the first search faster, but takes about 1 GB of memory all the time. |

## Set up redaction

Redaction replaces personal details with placeholders such as `<IBAN_1>` before the text goes to a cloud client. It needs a separate service that recognizes these details. Without it, cloud clients can only see Open documents, whatever their limit is.

1. Turn on the [`pii` service](../reference/index.md#optional-services).
2. Add your name, address, IBAN and similar details under **Known secrets**. chiro always replaces these, even if the service doesn't recognize them. The list is stored encrypted, so you need the [master key](../install.md#create-the-master-key) for this step.
3. Wait until chiro has analyzed your documents. Then open some of them and look at the tab **What a client sees**.

![A sample car insurance bill with the name, address, number plate and IBAN replaced](/images/client-view.png)

In this example, the name, address, number plate and IBAN were replaced. The yearly premium and the policy number are still there. If you don't want the policy number to be sent, add it to **Known secrets** as well.

## Limits of redaction

The service was built and tested for German documents and is less reliable in other languages. It can also miss something in a German document, for example a name that is split over two lines or a number that OCR didn't read correctly. Even without a name, the rest of the text may be enough to tell who it is about.

If this is a problem for a document, use Ask and check the text before you approve it, or use Sealed.

Redaction only applies to what chiro sends to a client. The files in the vault and in [folder mirrors](../backups.md#folder-mirrors) stay complete.
