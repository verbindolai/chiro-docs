# First setup and import

After you have created your passkey, chiro asks how your archive should start. You have three options:

- **Starter folders** in English or German. This is the best choice if you are new to chiro. You can rename the folders later.
- **Only the System area**, if you want to create your own folders.
- **An import** of documents that you already have.

It is a good idea to add a second passkey on another device under **Passkeys**, so that you can still sign in if you lose the first one.

## Import an existing folder

If the documents are on your computer, open **Import** and drag the folder into the browser.

If they are on the server, give chiro read access to the folder. Create a file `compose.override.yaml` next to `compose.yaml` and enter the path to your folder:

```yaml
services:
  chiro:
    volumes:
      - /path/to/old/archive:/import:ro
```

Then run `docker compose up -d` and choose `/import` in the setup.

In both cases chiro copies the documents and doesn't change your old folder. Please don't put the documents into the `vault` folder yourself. chiro doesn't start a vault in a folder that already contains other files.

## Check the result

chiro shows you where it would file each document and which ones still need OCR. The import then waits as one or more [plans](./filing.md#plans) that you review and apply.

Afterwards, search for a few documents by a word that appears in them and compare them with the originals. Keep your old folder at least until you have set up a backup and [tested it](./backups.md#test-a-restore).

## Use a vault you already have

If the `vault` folder contains a chiro vault already, for example from a backup, you don't see the first setup. If you have no passkey for this server, create a link for one:

```bash
docker compose exec chiro chiro passkeys enroll /vault --name Laptop
```

The link is valid for ten minutes. With the new passkey you can sign in, but you can't open encrypted documents yet. For these you have to [unlock with your recovery key](./security/encryption.md) once.
