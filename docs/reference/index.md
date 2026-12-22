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
| `CHIRO_SECRETS_KEY` | The [master key](../install.md#create-the-master-key) |
| `COMPOSE_PROFILES` | The optional services to start, separated by commas |

The [configuration guide](https://github.com/verbindolai/chiro/blob/main/docs/configuration.md) lists every setting and describes where chiro stores its files.

## Optional services

chiro can use three additional services. Compose starts them if you add their profile to `COMPOSE_PROFILES`. If you already run one of them somewhere else, set its address instead.

| Profile | What it is for | Address of your own service |
| --- | --- | --- |
| `pii` | Recognizes personal details for the [redaction](../security/tiers.md#set-up-redaction) and checks documents for [prompt injection](../security/injection.md) | `CHIRO_PII_URL` |
| `ollama` | Lets you [search by meaning](../search.md#search-by-meaning) | `CHIRO_OLLAMA_URL` |
| `ntfy` | Sends notifications to your phone, for example for approval requests | `CHIRO_NTFY_URL` |

For example, this line turns on the first two:

```dotenv
COMPOSE_PROFILES=pii,ollama
```

Compose allows the `pii` service up to 3.5 GB of memory and `ollama` up to 2 GB, in addition to the memory for chiro. Both download their models the first time they start, which can take a few minutes. Don't make these services available outside your server.

You set up notifications under **Pushes** on the **Server** page and can send a test there. `ntfy` needs a few more settings, which are explained in the [guide for notifications](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#approvals-and-pushes).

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
