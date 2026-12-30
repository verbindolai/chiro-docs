# Settings and commands

Settings that concern the server are in the `.env` file next to `compose.yaml`. After you change one, run `docker compose up -d` in the same folder. Restarting the container is not enough, because it then keeps the old settings.

You find all other settings in the web app. You can also enter keys and passwords there, for example for backups or an AI provider. If the same value is set in `.env` too, chiro uses the one from `.env`.

## Common settings

| Variable | Description |
| --- | --- |
| `CHIRO_PUBLIC_URL` | The HTTPS address at which you open chiro. Leave it empty for localhost |
| `CHIRO_UID`, `CHIRO_GID` | The user and group that chiro runs as. The default is 1000 for both |
| `CHIRO_VAULT_DIR` | The folder for the vault. The default is `./vault` |
| `CHIRO_DATA_DIR` | The folder for the server's own data. The default is `./data` |
| `CHIRO_MEMORY` | How much memory chiro may use. The default is `2g` |
| `CHIRO_OCR` | Set it to `off` to turn off OCR in the background |
| `CHIRO_OCR_JOBS` | How many pages OCR reads at the same time. The default is 1 |
| `CHIRO_OCR_LANGUAGES` | The languages OCR reads. The default is `deu+eng`, German and English. Other languages [have to be added to the image](https://github.com/verbindolai/chiro/blob/main/docs/configuration.md#wiring) first |
| `CHIRO_TAG` | The version of chiro to run. The default is `release`, which is always the latest one |
| `TZ` | Your time zone, for example `Europe/Berlin`. The default is `UTC`. Backups run at the times of this zone |
| `CHIRO_SECRETS_KEY` | The [master key](../install.md#create-the-master-key) |
| `COMPOSE_PROFILES` | The optional services to start, separated by commas |

The [configuration guide](https://github.com/verbindolai/chiro/blob/main/docs/configuration.md) lists every setting and describes where chiro stores its files.

## Optional services

chiro can use two additional services. Compose starts them if you add their profile to `COMPOSE_PROFILES`. If you already run one of them somewhere else, set its address instead.

| Profile | What it is for | Address of your own service |
| --- | --- | --- |
| `pii` | Recognizes personal details for the [redaction](../security/tiers.md#set-up-redaction) and checks documents for [prompt injection](../security/injection.md) | `CHIRO_PII_URL` |
| `ollama` | Lets you [search by meaning](../search.md#search-by-meaning) | `CHIRO_OLLAMA_URL` |

This line turns on both:

```dotenv
COMPOSE_PROFILES=pii,ollama
```

Compose allows each of them up to 2 GB of memory, in addition to the memory for chiro. Both download their models the first time they start, which can take a few minutes. Don't make these services available outside your server.

## Notifications

chiro can notify you on your phone or computer, for example about approval requests or a failed backup. Open chiro on each device that should get notifications and choose **Turn on** on the **Overview**, or **Turn on in this browser** under **Pushes** on the **Server** page. chiro asks for your passkey. On the **Server** page you can also send a test and remove devices again. On an iPhone or iPad, add chiro to the home screen first and turn notifications on in that app.

The notifications go through the push service of the browser's maker, for example Google for Chrome, so the server needs internet access. The text is encrypted for your browser and never names a document. The service only sees when a notification goes to which device.

Earlier versions used `ntfy` for this. The [configuration guide](https://github.com/verbindolai/chiro/blob/main/docs/configuration.md#coming-from-a-version-with-ntfy) explains how to switch.

## Background work

The **Overview** shows which of these are running. chiro works without them, but then something is missing:

| Name | What is missing without it |
| --- | --- |
| OCR | You can't search the text of new scans |
| Semantic search | The search only finds the exact words, not [documents with the same meaning](../search.md#search-by-meaning) |
| Personal-data detection | Cloud clients only see Open documents |
| Injection classifier | New files are only checked for hidden instructions with simple patterns. It is part of the `pii` service |
| Known secrets | Your own names and numbers are not always [replaced](../security/tiers.md#set-up-redaction) |
| Pushes | Your phone doesn't tell you about new approval requests |
| Backups | Your documents are only on this server |

## Commands

These commands are useful to check on a running server. Run them in the folder with `compose.yaml`.

```bash
# Show whether the containers are running
docker compose ps

# Check the vault for problems
docker compose exec chiro chiro doctor /vault

# List the clients and the open approval requests
docker compose exec chiro chiro clients list /vault
docker compose exec chiro chiro approvals list /vault
```

The [command guide](https://github.com/verbindolai/chiro/blob/main/docs/cli.md) describes all commands, for example for OCR and imports.
