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

Create a separate GitHub repository for this project. In **Settings → Pages → Build and deployment**, select **GitHub Actions**. Push to `main` or run the Documentation workflow on `main`.

The [workflow](.github/workflows/pages.yml) reads the site's base path from Pages. Pull requests build under a test subpath without deploying. See [GitHub's Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) for repository permissions.

## Scope and attribution

The guide follows the public chiro main branch. Check release-sensitive instructions against the intended image before publishing. The text was last checked against [chiro at d5eb15d](https://github.com/verbindolai/chiro/tree/d5eb15d). The screenshots, wordmarks and favicon come from that project's `docs/images` and `web/public`. This project uses the same [AGPL-3.0-only license](LICENSE).
