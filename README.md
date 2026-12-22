# Ki.CL design system

The components, styles, icons and widgets that [Ki.CL](https://github.com/kenilam/Ki.CL) renders, built as a Module Federation remote named `design`. The host loads it at runtime the same way it loads the API client from [Ki.CL-api](https://github.com/kenilam/Ki.CL-api).

## Run it

```bash
cp .env.template .env   # NODE_ENV, PORT, KICL_CLIENT_KEY, KICL_I18N_URL
make start              # install, build the remote on every change and serve it
```

The remote's manifest is at `http://localhost:3200/client/mf-manifest.json`, which is what a host registers it by, and its types are at `/client/@mf-types.zip`. Vite's dev server writes root-absolute imports whatever its base, so the host always loads the built remote; after a change the build reruns and a page reload shows it.

| Command | What it does |
| --- | --- |
| `make run` | Build the remote on every change, and serve it and its types |
| `make run.production` | Build the remote and bundle the server, then start it with `node`, as the image does |
| `make build` | Build `Design/dist` only |
| `make lint` | oxlint and stylelint |
| `make typecheck` | `tsc --noEmit` on `Design` |
| `make words` | Send this repo's English to Ki.CL-i18n at `KICL_I18N_URL` (dev's by default), as each deploy does; `make words.prune` removes dead keys a release later |

## What it exposes

| Module | Source |
| --- | --- |
| `design/components` | `Design/src/components` |
| `design/core` | `Design/src/core`: the reset, tokens and `kicl-*` utilities. Import it once, before anything else. |
| `design/core/constants` | `Design/src/core/constants.ts` |
| `design/docs` | `Docs`: a home page, a page for each component with a live preview, presets and their code, and the pattern and token pages. A host mounts it under any route that ends in a splat, such as `<Route path='design-system/*' element={<Docs />} />` |
| `design/helper` | `readColor`, `mergeRefs`, `CSSUnit` and `truncateText` |
| `design/hooks` | `useResponsive`, `useResizeObserver`, `useClipboard`, `useNow`, `useClosedBy`, `useInView`, `useOverlayContents`, `usePrinting`, and `useTranslation` with `Trans` |
| `design/icons` | `Company`, `Logo`, `Menu` and the `IconType` type |
| `design/router` | The `Router`, and `Route` and `Routes`, where a `protectedBy` check guards a route; `useCloseOnNavigate` and the `react-router-dom` APIs the site uses |
| `design/status` | The HTTP status pages, `Status401` for a route its check refused, and the route `ErrorElement` |
| `design/widgets` | `Background`, `GlobalHeader`, `SiteLogo` and `ThemeToggle` |

All the CSS goes out as one stylesheet (`bundleAllCSS`). It loads with whichever module the host imports first. The Chinese, Japanese and Korean font sheets are the exception: `core/styles/font.languages.ts` imports them with `?url` and adds one only when `<html lang>` needs it. `@module-federation/vite` lists every `.css` file in the build as a stylesheet of every expose ([#1605](https://github.com/module-federation/vite/issues/1605)), so a Yarn patch in `.yarn/patches` leaves `?url` stylesheets out of the manifest and the remote entry. Drop the patch once a release fixes it.

`react`, `react-dom`, `react-router-dom`, `react-hook-form`, `i18next` and `react-i18next` are shared singletons. Views import routing from `design/router`, never from `react-router-dom` directly. The host has to share the same six. `HyperLink` and the status pages use the host's router context, the form components use the form context a view creates with `useForm`, and the copy comes from the host's i18next.

## Decisions

- **Icon sets aren't re-exported.** Exposing `Ri` or `Fa` as a namespace ships every icon in the set, which made the components chunk 13.8 MB. Components import the icons they use from `react-icons`, and the host does the same.
- **Sass stays inside this repo.** The partials in `Design/src/**/_*.scss` are prepended to every stylesheet here, as they were in the host. The host never sees them. Its views use the runtime tokens: `--kicl-color-*`, the `kicl-*` utilities, and the `--kicl-viewport-*` flags for style queries.
- **Paper is part of the system.** `core/styles/print.scss` sets type in points, so everything in rem follows it, sets the page margin, and hides what only a screen can use: anything with `kicl-print-hidden`, which the global header and the `Details` marker carry. Every `Details` prints open, whatever state it is in. `useResponsive` takes the dark theme off for the print. A view that needs a smaller size on paper puts `kicl-print-font-size-small`, `-smaller` or `-smallest` on one of its elements, and `kicl-print-break-inside-avoid` and `kicl-print-break-after-avoid` keep blocks and headings from splitting across sheets.
- **No copy in components.** Every label, placeholder and message is a key in `Design/src/locales/en-US/design.json`, read with `useCopy` from `Design/src/locales/use-copy.ts`. With a host, the text comes from the `design` namespace in its database, sent there by `make words` locally and by each deploy's `Words` step. With no host, or for a key the database does not have yet, it is the English in the build. `useCopy` never suspends, because components render inside spinners and outside any route.
- **The docs' prose has its own namespace.** MDX pages and preset descriptions read `Design/src/locales/en-US/design-docs.json` through `Copy` in `Design/src/mdx/copy.tsx`, so visitors who never open the docs don't download them. Each section is one Markdown string. Code samples stay in the MDX. Docs only render in the host, so this namespace comes from the database alone and is sent the same way.
- **Docs are MDX beside each component, and they present rather than explain.** A component's page is `Design/src/components/<name>/docs/index.mdx`, loaded when it is opened, and listed once it is in a category in `Design/src/component-pages.ts`. A page is a lead sentence and one `<Preview>`: the example on a stage, a dropdown of presets, a toggle for each prop in the page's `docs/controls.ts`, and the code for what is shown. Each preset is a folder in `docs/`: `preview.tsx` is the example, a component named `Preview` that spreads the props it is given last on the page's component, and `preset.tsx` wraps it in a `<Preset>` with the file itself, read with `?raw`, as the code. The code shows the component under the preset's name with the chosen props written on that tag, so the file and the code can't disagree. The routes are relative, so the docs work under whatever path the host mounts them on.
- **Cascade layers match the host.** `Design/scripts/get-style-layer.ts` and Ki.CL's `App/.client/helper/get-style-layer.ts` must list the same layers in the same order. Both stylesheets end up on one page, and the first layer order the browser sees applies to both.

## Hosting

It's set up the same way as Ki.CL-api. The `Dockerfile` builds the remote into the image, and `Server/index.ts` serves it on Cloud Run at its own `/client`. The server refuses any request without an `x-client-key` header that matches `KICL_CLIENT_KEY`. Every proxy in front of it adds the header, so a browser never sees the key. It has no CORS: browsers always load it through the host's same-origin proxy, which strips the host's own prefix. `remoteEntry.js` and `mf-manifest.json` are served `no-cache` and the hashed assets as immutable.

## Release

A merge into `develop` runs `cloudbuild.yaml` on the `ki-cl-design-develop` trigger, which deploys `ki-cl-design-dev`. The Release workflow fast-forwards `main` to `develop`, and `ki-cl-design-main` deploys `ki-cl-design`. Each build then sends its English (`Words`) and deploys.

The `Words` step runs `scripts/words.mjs`, which sends `Design/src/locales` to Ki.CL-i18n before the deploy. Dev's Ki.CL-i18n translates what's new at once, and production's copies dev's translations, so a change reaches dev first. A failed send doesn't stop the deploy, and the nightly run fills in what's missing. Locally, `make words` sends the same files to `KICL_I18N_URL` in `.env`, and `make words.prune` removes keys a release after the code stops reading them.
