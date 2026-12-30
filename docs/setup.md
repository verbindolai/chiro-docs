# First setup and import

After you have created your passkey, chiro asks how your archive should start. You have three options:

- **Starter folders** in English or German. This is the best choice if you are new to chiro. You can rename the folders later.
- **Only the System area**, if you want to create your own folders.
- **An import** of documents that you already have.

It is a good idea to add a second passkey on another device, so that you can still sign in if you lose the first one.

## Passkeys

You manage your passkeys under **Passkeys**. To add one, you confirm it with a passkey you already have.

Many passkeys are synced between your devices, for example with iCloud Keychain or Google Password Manager. On such a device you can sign in right away. For any other device, create a link under **Passkeys** and open it there.

You stay signed in for up to 7 days, or for 1 day if you don't use chiro. The page also lists the browsers that are signed in, and you can sign out each of them. If you remove a passkey, the browsers that used it are signed out too.

If you lost all your passkeys, create a link for a new one on the server:

```bash
docker compose exec chiro chiro passkeys enroll /vault --name Laptop
```

## Name your vault

On the **Server** page, under **Names**, you can give your vault a name and enter your own. Both are optional, and AI clients don't see them.

The name of the vault appears in the navigation, in the browser tab and at the beginning of every notification. This helps if you run chiro twice, for example once for trying things out. With your own name, the **Overview** greets you.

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

You can also import from the command line of another computer. The [server guide](https://github.com/verbindolai/chiro/blob/main/docs/operations.md#importing-from-another-computer) explains how. You allow the computer with a code, and it can then import for 12 hours.

If an upload stops halfway, choose the same folder again and chiro continues where it stopped.

In all cases chiro copies the documents and doesn't change your old folder. Please don't put the documents into the `vault` folder yourself. chiro doesn't start a vault in a folder that already contains other files.

## Check the result

chiro shows you where it would file each document and which ones still need OCR. You can also choose a stricter tier for a folder there, for example for health papers. The import then waits as one or more [plans](./filing.md#plans) that you review and apply.

Afterwards, search for a few documents by a word that appears in them and compare them with the originals. Keep your old folder at least until you have set up a backup and [tested it](./backups.md#test-a-restore).

## Use a vault you already have

If the `vault` folder contains a chiro vault already, for example from a backup, you don't see the first setup. If you have no passkey for this server, create a link for one:

```bash
docker compose exec chiro chiro passkeys enroll /vault --name Laptop
```

The link is valid for ten minutes. With the new passkey you can sign in, but you can't open encrypted documents yet. For these you have to [unlock with your recovery key](./security/encryption.md) once.
