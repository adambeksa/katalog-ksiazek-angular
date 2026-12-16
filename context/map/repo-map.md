# Mapa repozytorium: katalog-ksiazek-angular

Stan na 2026-12-16 (HEAD `8139004`). Źródła: `git log --name-only` (cała historia, 2 commity), ręczny `grep` importów w `src/`, odczyt plików konfiguracyjnych.

## 1. TL;DR

Repo to katalog książek „Biblioteka ABE” w Angular 22 z SSR (`@angular/ssr` + Express, `src/server.ts`). Czyta dane wyłącznie z publicznego API Wolnych Lektur (`src/app/modules/product/infrastructure/api-services/ProductApiService.ts`) i nie ma własnego backendu poza proxy `/wl-xml/:file`. Jest jedną z sześciu siostrzanych implementacji tej samej aplikacji (angular, astro, next-js, nuxt, react, vue). Prawie cały kod powstał w jednym commicie migracyjnym (`91b79d3`, „migration from vue to angular”), więc historia nie mówi jeszcze nic o tym, gdzie skupia się praca. Ból: brak `.gitignore` przy śledzonym `dist/`, brak testów i zewnętrzne API z pułapkami (miniatury 404, XML bez CORS).

```mermaid
flowchart TD
  P["presentation<br/>pages, components (product, banner, shell, shared/ui)"]
  A["application<br/>ProductStore, ProductFilterStore (signals)"]
  D["domain<br/>Product, ProductFilterService, I*.interface"]
  I["infrastructure<br/>ProductApiService, adapters, DTO"]
  X["src/app: app.routes, i18n"]
  S["src/server.ts (Express, /wl-xml proxy)"]
  WL[("Wolne Lektury API + XML")]
  P --> A
  P --> D
  A --> D
  A --> I
  I --> D
  P --> X
  A -. "ProductFilterStore → I18n" .-> X
  I --> WL
  I -. "XML przez /wl-xml/" .-> S --> WL
```

## 2. Teren

| Obszar | Pliki (git ls-files) | Rola |
|---|---|---|
| `src/app/modules/product/presentation` | 27 | strony `HomePage`, `ProductListingPage`, `ProductCardPage` + komponenty i skeletony; największa powierzchnia |
| `src/app/modules/product/infrastructure` | 6 | jedyny punkt styku z API; mały, ale głęboki (adaptery DTO → `Product`, parsowanie licencji z XML w `utils/productAdapterUtils.ts`) |
| `src/app/modules/product/domain` | 5 | `Product.ts`, `ProductFilterService.ts`, interfejsy |
| `src/app/modules/product/application` | 2 | stany na sygnałach, cache listy w `ProductStore.loadAllProducts` |
| `src/app/modules/shared/ui` | 10 | Header, Footer, Navigation, Breadcrumbs, Skeleton |
| `banner`, `shell` | 2 + 2 | `MainBanner`, `NotFoundPage` (tylko presentation) |
| `src/app/*.ts` | 6 | bootstrap, routing (`app.routes.ts`, `app.routes.server.ts`), `i18n.ts` |
| `src/server.ts` | 1 | Express: proxy XML, statyki, render Angular |
| `dist/` | 39 śledzonych | artefakt buildu w gicie, nie źródło |

Aktywność w czasie (`git log --name-only`):
- `91b79d3` (2026-10-24): 119 plików, w tym 39 w `dist/`. Migracja z Vue dotyka wszystkiego, więc nie mierzy hotspotów.
- `8139004` (2026-12-16): 3 pliki (`ProductListAdapter.ts`, `IProductListDto.interface.ts`, `ProductBox.ts`). To pierwszy realny sygnał zmiany. `dist/` nie został przebudowany, więc śledzony `dist/` jest nieaktualny względem `src/`.

Największe pliki TS (`wc -l`): `ProductCardPage.ts` 151, `DownloadModal.ts` 119, `ProductListingPage.ts` 115, `Breadcrumbs.ts` 98. Cały `src/**/*.ts` ma około 2000 linii.

## 3. Realne powiązania

Metoda: ręczny `grep "from '"` po `src/**/*.ts`, a nie dependency-cruiser. Graf jest przybliżony: pomija importy dynamiczne poza `app.routes.ts` i powiązania przez szablony.

Kierunek warstw w `product` (zaobserwowany): presentation → application → domain, infrastructure → domain. Odstępstwa:
- **application → infrastructure bezpośrednio:** `ProductStore.ts` importuje konkretną klasę `ProductApiService`, bez interfejsu w domain. `src/app/modules/README.md` zakłada, że infrastructure implementuje interfejsy domeny, ale ich tu nie ma.
- **application → i18n:** `ProductFilterStore.ts` importuje `I18n` (`../../../../i18n`), czyli store zależy od warstwy UI-owej.
- **cykl przez routing (leniwy):** `app.routes.ts` leniwie ładuje strony z `modules/product`, a `ProductBox.ts`, `Header.ts`, `Navigation.ts`, `Breadcrumbs.ts` i `MainBanner.ts` importują `ROUTES` z `app.routes.ts`. Cykl istnieje tylko przez `import()`, więc się buduje, ale moduły zależą od pliku root.
- **moduł → moduł:** `product/.../HomePage.ts` importuje `banner/.../MainBanner`, a `product` importuje `shared/ui` (Skeleton, Breadcrumbs). Presentation nie importuje infrastructure (grep: brak trafień).

Co zmienia się razem (historia gita, 1 commit niemigracyjny): DTO + adapter (infrastructure) i `ProductBox` (presentation). Zmiana kształtu danych z API przechodzi więc przez całą pionową ścieżkę. `dist/` zmienia się przez regenerację (`npm run build`), a nie przez edycję ręczną. To tańsze, ale hałaśliwe sprzężenie: każdy lokalny build zmienia śledzone chunki w `dist/`.

Teren bez grafu: style SCSS (`src/styles/*`, `*.scss`) i `src/translations/pl.json` (klucze używane w szablonach przez pipe `t`). Ich powiązania są `unknown`.

## 4. Strefy ryzyka

1. **`ProductListAdapter.ts` / pola obrazków API.** `simple_thumb` i `cover_thumb` zwracają 404, a działa tylko `cover` z prefiksem `https://wolnelektury.pl/media/` (commit `8139004`).
2. **`src/server.ts` + `ProductApiService.getLicenseData`.** XML bez CORS idzie przez proxy `/wl-xml/` z nagłówkiem `Range: bytes=0-16383`. Brak proxy oznacza brak licencji na karcie produktu. Czy Vercel uruchamia ten Express w produkcji: `unknown` (w repo nie ma `vercel.json`).
3. **Brak `.gitignore` + śledzony `dist/`.** `git add .` wciągnie `node_modules/` i `.angular/`. `dist/` już rozjeżdża się z `src/`.
4. **`app.routes.server.ts`.** Tryby renderowania (Prerender dla `''` i `products`, Server dla `products/:id`) i `isLoading = true` na start w `ProductStore` decydują, że SSR pokazuje skeleton. Pobieranie danych w prerenderze zmieni build.
5. **Zero testów.** Nie ma plików `*.spec.*` ani `*.test.*`, `angular.json` nie ma targetu `test`, więc `npm test` nie zadziała, mimo że `tsconfig.spec.json` istnieje. Jedyna weryfikacja to `npm run build`.
6. **Nieaktualny `src/app/modules/README.md`.** Opisuje `index.js`, „libs” i alias `@/`, których nie ma. Linkuje `product/README.md`, który nie istnieje.

## 5. Kogo zapytać / źródło prawdy

Jeden autor całej historii: Adam Beksa (`git log --format=%ae | sort -u`).

| Strefa | Źródło prawdy |
|---|---|
| Intencja produktu, deploy, domeny (`katalog-ksiazek-angular.vercel.app`, `biblioteka-angular.adambeksa.pl`: oba odpowiadają 200, zweryfikowane 2026-12-16: pole homepage repo na GitHubie i linki na adambeksa.pl) | Adam Beksa |
| Kształt danych, pola obrazków, XML licencji | dokumentacja i odpowiedzi `https://wolnelektury.pl/api/books/` i `/api/books/<slug>/` |
| Zachowanie referencyjne UI i proxy XML | repozytoria siostrzane, zwłaszcza `katalog-ksiazek-vue` (źródło migracji `91b79d3`) i `vercel.json` w wersjach Vue/React (komentarz w `src/server.ts`) |
| SSR/prerender | `src/app/app.routes.server.ts`, dokumentacja `@angular/ssr` |

## 6. Pierwszy dzień

1. `src/app/app.routes.ts` i `src/app/app.routes.server.ts`: trasy i tryby renderowania.
2. `src/app/modules/product/infrastructure/api-services/ProductApiService.ts`: wszystkie wywołania API i logika proxy XML.
3. `src/app/modules/product/infrastructure/adapters/ProductListAdapter.ts` i `ProductDetailAdapter.ts`: mapowanie DTO → `Product` (w tym obrazki).
4. `src/app/modules/product/domain/Product.ts` i `domain/services/ProductFilterService.ts`: model i filtrowanie.
5. `src/app/modules/product/application/stores/ProductStore.ts`: cache listy, `isLoading` pod SSR.
6. `src/app/modules/product/presentation/pages/ProductListingPage/ProductListingPage.ts` i `components/ProductBox/ProductBox.ts`: główny widok listy.
7. `src/server.ts`: proxy `/wl-xml/:file` i serwowanie SSR.
8. `src/app/i18n.ts` + `src/translations/pl.json`: wszystkie teksty UI.

## 7. Ograniczenia

- Okno czasowe: cała historia, czyli 2 commity (2026-10-24 do 2026-12-16). Commit migracyjny zaciera hotspoty i co-change, więc wnioski o aktywności są słabe.
- Graf importów zebrano ręcznym grepem. Nie obejmuje SCSS, JSON-a tłumaczeń ani powiązań szablon → komponent.
- Konfiguracja Vercela (branch, komenda buildu, sposób uruchomienia SSR) jest poza repo: `unknown`.
- Mapa nie ocenia jakości kodu ani wydajności. Nie weryfikowano zachowania produkcyjnego.
