# Repository Guidelines

Biblioteka ABE: a read-only book catalog over the Wolne Lektury public API, built with Angular 22 (standalone components, signals) and SSR through `@angular/ssr` + Express (@src/server.ts). It is one of six sibling implementations (angular, astro, next-js, nuxt, react, vue) of the same app. Repo map: @context/map/repo-map.md. Foundation docs: @context/foundation/README.md. Read them when a task needs them, not up front.

## Hard Rules

- There is no `.gitignore`, and `dist/` is tracked. Stage source files by path; never run `git add .`/`-A`, and never commit `dist/`, `node_modules/` or `.angular/`.
- `simple_thumb` and `cover_thumb` from `/api/books/` return 404. List images use `cover` prefixed with `https://wolnelektury.pl/media/` (@src/app/modules/product/infrastructure/adapters/ProductListAdapter.ts). Do not switch back to thumbnails.
- Wolne Lektury XML has no CORS headers. Fetch it in the browser via the `/wl-xml/:file` proxy in @src/server.ts, never directly.
- Keep `<meta name="robots" content="noindex, nofollow">` in @src/index.html; it is intentional.
- Book data loads in the browser. `''` and `products` are prerendered skeletons, `products/:id` is server-rendered (@src/app/app.routes.server.ts). Do not fetch the API during prerender.
- Vercel builds every push to `main`; there is no CI gate. Run `npm run build` before pushing.

## Project Structure

- `src/app/modules/<module>/{presentation,application,domain,infrastructure}/` (layer rules in @src/app/modules/README.md; its `index.js`, `libs` and `@/` alias parts are not implemented, so use relative imports). Only `product` uses all four layers; `banner`, `shell` and `shared/ui` are presentation-only.
- API DTOs live in `infrastructure/interfaces/`; map them to `domain/Product.ts` in `infrastructure/adapters/`. Presentation imports domain interfaces and application stores, never infrastructure.
- Routes and the `ROUTES` path helper: @src/app/app.routes.ts. UI strings: `src/translations/pl.json`, read through `I18n` / the `t` pipe (@src/app/i18n.ts). Do not hard-code Polish text in templates.

## Commands (npm)

- `npm start`: dev server on :4200.
- `npm run build`: production build plus prerender; the only verification step (AOT type-check).
- `npm run serve:ssr:katalog-ksiazek-angular`: run the built SSR server on :4000 (needed to test `/wl-xml`).
- `npm test` does not work: `angular.json` has no `test` target and there are no `*.spec.ts` files.

## Conventions

- Keep @src/styles/_tokens.scss identical in all six `katalog-ksiazek-*` repos (angular's copy differs only in its header comment). Change tokens in all six or not at all.
- Component files are `PascalCase/PascalCase.ts` with a sibling `.scss` and an inline template; skeleton variants are `<Name>Skeleton.ts`.
- Interfaces are `I<Name>.interface.ts`.
- Commits: one line, lowercase, Conventional prefix (`feat:`, `fix:`), no AI co-author trailer.
