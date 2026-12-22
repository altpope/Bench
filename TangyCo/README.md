# TangyCo

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Firebase configuration

Copy `.env.example` to `.env` and set the Firebase web app values from your Firebase project. These client configuration values identify the project; do not put service-account keys in `VITE_` variables or commit them.

Products and categories are read from the public Firestore collections `products` and `categories`. `firestore.rules` intentionally denies browser writes until administrator authentication is implemented. The public administration UI therefore cannot mutate the live database yet.

### Seed data

Seed the initial categories and menu products using the Firebase Admin SDK:

1. Set `VITE_FIREBASE_PROJECT_ID` in `.env`.
2. Authenticate locally with Google Application Default Credentials for a trusted account with Firestore write access. Never commit or expose service-account credentials.
3. Run `npm run seed`.

The script uses stable document IDs and merge writes, so it can be safely rerun to update the initial seed records.

### Local development checks

```sh
npm test
npm run type-check
npm run build
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```
