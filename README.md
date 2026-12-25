# chiro documentation

English user guides for [chiro](https://github.com/verbindolai/chiro). This is an independent VitePress project. It needs no running chiro server, application checkout or access to a vault.

## Work locally

With Node.js 24 and npm, run the following in the project root.

```sh
npm ci
npm run dev
```

Edit the Markdown in `docs/`. The navigation lives in `docs/.vitepress/config.mts`. Use relative links between Markdown pages. Place public images in `docs/public/images/`. Use synthetic data for every example and screenshot.

## Verify the production build

```sh
npm run build
BASE_PATH=/chiro-docs/ npm run build
BASE_PATH=/chiro-docs/ npm run preview
```

Open the preview address with `/chiro-docs/` at the end. Use the same base when building and previewing. The build checks local links, anchors, assets and accidental links outside the configured base. Search is built locally. The static output is in `docs/.vitepress/dist/`.

## Publish on GitHub Pages

A push to `main` publishes the site at https://verbindolai.github.io/chiro-docs/ through the [workflow](.github/workflows/pages.yml). Pull requests build under a test subpath without deploying.

The web app links to sections of this site from `web/src/docs.ts` in the chiro repository. If you rename a heading, change the link there too.

## Scope and attribution

The guide describes the latest release of chiro. The text was last checked against [chiro 1.12.0](https://github.com/verbindolai/chiro/releases/tag/v1.12.0). The screenshots, wordmarks and favicon come from that project's `docs/images` and `web/public`. This project uses the same [AGPL-3.0-only license](LICENSE).
