# Nidovelo Library

The design system library for Nidovelo's wallet interface. It is intended to document the visual foundations and reusable UI patterns shown in the Nidovelo design.

## Project status

This project is at an early stage: it currently contains an Astro layout, an empty home page, global Tailwind CSS setup, and brand icons. The design is a reference, not a description of functionality already implemented.

The **Nidovelo DS · Components** design outlines foundations for colors, typography, icons, spacing, corner radius, and logo and motion. It also shows a component catalog with wallet UI previews, including balance cards, buttons, address inputs, navigation, account selection, activity rows, status badges, and fee alerts. Search, token export, and React, Vue, and HTML examples are shown in the design but are not yet implemented here.

## Getting started

Requirements: Node.js `>=22.23.4` and pnpm.

```sh
pnpm install
pnpm exec astro dev --background
```

Manage the background development server with:

```sh
pnpm exec astro dev status
pnpm exec astro dev logs
pnpm exec astro dev stop
```

## Commands

| Command                | Description                           |
| ---------------------- | ------------------------------------- |
| `pnpm build`           | Build the production site in `dist/`. |
| `pnpm preview`         | Preview the production build locally. |
| `pnpm astro -- --help` | Show Astro CLI help.                  |

## Project structure

```text
public/                 Favicons and web manifest
src/
  layouts/Layout.astro  HTML shell and shared metadata
  pages/index.astro     Home page
  styles/global.css     Global styles and Tailwind import
astro.config.mjs        Astro and Tailwind Vite configuration
```

Built with [Astro](https://docs.astro.build/) and [Tailwind CSS](https://tailwindcss.com/).
