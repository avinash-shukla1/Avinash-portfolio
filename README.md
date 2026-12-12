# Avinash Shukla — Developer Portfolio

A Next.js portfolio with selected projects, experience and contact links.

**[View the live portfolio on GitHub Pages](https://avinash-shukla1.github.io/Avinash-portfolio/)** · [Vercel mirror](https://avinash-portfolio-bice.vercel.app/)

## Project links

- **WhatsApp Clone:** [Public demo](https://whatsapp-clone-delta.vercel.app/) · [Vercel deployment (login required)](https://whatsapp-clone-51kmwvfkb-avinash-shukla1s-projects.vercel.app/) · [Source](https://github.com/avinash-shukla1/whatsapp-clone)
- **Obys Agency Clone:** [Live demo](https://avinash-shukla1.github.io/obys.agency-clone/) · [Source](https://github.com/avinash-shukla1/obys.agency-clone)

## Run locally

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## GitHub Pages build

```sh
pnpm build:pages
```

This exports the site to `out/` and checks its asset paths and primary project links.
The project site uses the `/Avinash-portfolio` base path; serve `out/` at that subpath when testing the export locally.
Set `PORTFOLIO_BASE_PATH` for another project path.

For GitHub Pages, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
The portfolio workflow builds pull requests without deploying. It publishes the static output from
`main` at [the portfolio URL](https://avinash-shukla1.github.io/Avinash-portfolio/) once Pages uses Actions.
A normal `pnpm build` still uses the standard Next.js configuration for root-domain deployment.
