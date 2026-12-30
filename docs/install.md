# Install chiro

chiro runs in Docker. You need:

- a machine with an amd64 or arm64 processor that is always on, such as a home server or a NAS
- Docker with Compose 2.24 or newer
- about 2 GB of memory for chiro, and more if you turn on [optional services](./reference/index.md#optional-services)

## Choose an address

You sign in to chiro with a passkey. A passkey only works at the address it was created for, so decide on the address before you start.

- **To try chiro on the same computer**, use `http://localhost:8090`. No further setup is needed.
- **To use chiro from other devices**, you need an HTTPS address with a host name. The easiest way is [Tailscale](https://tailscale.com). A reverse proxy that you already have works too. The [server guide](https://github.com/verbindolai/chiro/blob/main/docs/install.md#4-an-https-address) explains both.

If you want to [encrypt documents](./security/encryption.md) later, give chiro a host name that no other app uses.

## Download the files

```bash
mkdir chiro && cd chiro
curl -fsSLO https://raw.githubusercontent.com/verbindolai/chiro/main/docker/compose.yaml
curl -fsSL -o .env https://raw.githubusercontent.com/verbindolai/chiro/main/docker/.env.example
mkdir vault data
```

Your documents will be stored in `vault`, and everything that belongs to the server in `data`. Leave both folders empty for now. If you already have documents, you can [import them](./setup.md#import-an-existing-folder) later.

These commands download the files from the main branch, but the container itself is the latest release. If you want both from the same version, download the files from the [release page](https://github.com/verbindolai/chiro/releases/latest).

Now open `.env` in an editor:

- Set `CHIRO_PUBLIC_URL` to your HTTPS address, including the port if it has one. Leave it empty if you use localhost.
- chiro runs as the user and group `1000`. If the two folders belong to somebody else, set `CHIRO_UID` and `CHIRO_GID` to the owner's numbers. You can find yours with `id -u` and `id -g`.

## Start chiro

```bash
docker compose up -d
curl -fsS http://localhost:8090/health
```

After a short time the second command should print `{"status":"ok"}`. If it doesn't, look at the log with `docker compose logs chiro`.

If chiro isn't allowed to write to the vault folder, it doesn't start the vault. The log and the web app then show the reason and a command that fixes it.

Make sure that port 8090 can't be reached from the internet.

## Create the master key

chiro encrypts the passwords and API keys you save in the web app. It needs a master key for this, which you create once:

```bash
docker compose exec -T chiro chiro keygen >> .env
docker compose up -d
```

The first command adds the key to your `.env` file without showing it. Don't run it a second time, because a new key can't open what was saved with the old one.

Store a copy of the key outside the server and don't share your `.env` file.

## Create your passkey

chiro writes a setup link to its log. Show it with:

```bash
docker compose logs chiro | grep -A5 'Setup:'
```

If there are several links, use the newest one. Open it at the address you chose and create your passkey.

**Whoever opens this link first becomes the owner of this chiro**, so do it right away and don't share the log.

Continue with the [first setup](./setup.md).

## Update chiro

Read the [release notes](https://github.com/verbindolai/chiro/releases) first and check that your last [backup](./backups.md) worked. Then run in the folder with `compose.yaml`:

```bash
docker compose pull
docker compose up -d
```

If the release notes say that `compose.yaml` changed, download it again before that. Your own settings are in `.env` and `compose.override.yaml` and stay as they are.

By default you always get the latest release. To stay on a certain version, set `CHIRO_TAG` in `.env`, for example to `1.13`.
