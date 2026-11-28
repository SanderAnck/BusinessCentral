# AL Academy

Een mobiele leerapp (PWA) om **AL-development voor Microsoft Dynamics 365 Business Central** te leren, voor functionele consultants met weinig programmeerervaring. Hoofdstukken van ongeveer 5 minuten, in het Nederlands (Vlaams), met technische termen in het Engels zoals in BC zelf.

**Live:** https://sanderanck.github.io/BusinessCentral/

De app ziet eruit als de BC-webclient: de startpagina is een Role Center met cues, de modules zijn een List page en elk hoofdstuk is een Card page met FastTabs en een action bar. Na het eerste bezoek werkt alles offline.

## Stand van zaken

| Fase | Inhoud | Status |
|---|---|---|
| 1 | Projectsetup, styling, navigatie, PWA, deploy, modules 0–2 | klaar |
| 2 | Modules 3–6 | gepland |
| 3 | Modules 7–9 | gepland |
| 4 | Modules 10–12, module-quiz, flashcards, afwerking | gepland |

Zie [CHANGELOG.md](CHANGELOG.md).

## Waarom Astro?

[Astro](https://astro.build) genereert een volledig statische site (ideaal voor GitHub Pages), stuurt standaard geen JavaScript mee naar de browser, en heeft **content collections**: elk hoofdstuk is een los MDX-bestand met frontmatter dat bij de build gevalideerd wordt. Syntax highlighting gebeurt bij de build met Shiki, met een eigen AL-grammar, zodat de browser niets hoeft te doen.

## Lokaal draaien

Vereist: Node.js 22.23 of hoger.

```bash
npm install
npm run dev        # ontwikkelserver op http://localhost:4321/BusinessCentral/
npm run build      # content-check + build naar dist/ + linkcheck
npm run preview    # de gebouwde site lokaal bekijken (met service worker)
```

De service worker wordt alleen geregistreerd in de gebouwde site (`npm run preview`), niet in `npm run dev`.

## Deployen

Elke push naar `main` bouwt en publiceert de site via GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)). Pull requests worden alleen gebouwd en gecontroleerd.

Eenmalig in de repository: **Settings > Pages > Build and deployment > Source = GitHub Actions**.

De `base`-path (`/BusinessCentral`) en de site-URL komen in de workflow uit `actions/configure-pages`. Lokaal gelden de standaardwaarden uit [astro.config.mjs](astro.config.mjs). Andere repository-naam? Zet dan `BASE_PATH=/<repo>` als omgevingsvariabele, of pas de standaardwaarde aan.

## Een nieuw hoofdstuk toevoegen

1. Kopieer [CHAPTER_TEMPLATE.mdx](CHAPTER_TEMPLATE.mdx) naar `src/content/chapters/<NN-module>/<id>-<naam>.mdx`, bijvoorbeeld `src/content/chapters/03-al-basis/3-1-syntax.mdx`.
2. Vul de frontmatter in: `id`, `module`, `titel`, `duur`, `niveau`, `leerdoelen`, `tags`, `bronnen` en `quiz`.
3. Schrijf de acht verplichte secties als `<FastTab title="…">`, in deze volgorde: Brug vanuit functioneel, Uitleg, Visueel, Codevoorbeeld, Lees de code, Mini-quiz, In je job, Samenvatting. De FastTab "Leerdoel" maakt de app zelf uit `leerdoelen`.
4. Nieuwe termen voor `<Termen ids={[…]} />` voeg je toe in [src/data/glossary.ts](src/data/glossary.ts).
5. `npm run build`. De build faalt als frontmatter of een sectie ontbreekt, als een term niet bestaat, of als een interne link kapot is. Het woordenaantal (richtlijn 450–950, exclusief code) verschijnt als waarschuwing.

Het hoofdstuk verschijnt automatisch in de module, de zoekfunctie, de Daily byte en de offline cache.

### Beschikbare componenten in MDX

Geen import nodig (zie [src/components/mdx.ts](src/components/mdx.ts)):

| Component | Gebruik |
|---|---|
| `<FastTab title>` | Een inklapbare sectie |
| `<AnnotatedCode notes={[…]}>` | Rond een codeblok met `mark=3,7` in de meta: tikbare markers met uitleg |
| `<ReadCode vraag>` + `<Answer>` | "Lees de code"-oefening met uitklapbaar antwoord |
| `<Quiz vragen={frontmatter.quiz} chapter={frontmatter.id} />` | Mini-quiz |
| `<TryIt id titel>` | Opdracht voor de lijst "Voor achter de pc" |
| `<Callout type="tip/legacy/check/warn">` | Kader, bijvoorbeeld "Legacy, kom je nog tegen bij klanten" |
| `<Figure caption>` | Diagram met knop voor volledig scherm en zoom |
| `<Termen ids>` | Links naar de woordenlijst |
| `<VsCodeMock />`, `<BcCardMock />` | Nagebouwde VS Code-interface en BC Card page |

Codeblokken: ```` ```al title="Customer.TableExt.al" mark=1,5 ````. Talen: `al` (eigen grammar), `json`, `http`, `powershell`, `diff`, `text` en alles wat Shiki kent.

## Kleuren aanpassen

Alle kleuren staan als CSS-variabelen bovenaan [src/styles/global.css](src/styles/global.css): `--accent` (teal), `--appbar-bg`, `--bg`, `--surface`, de statuskleuren en `--dia-1` tot `--dia-4` voor diagrammen. Het donkere thema herdefinieert dezelfde variabelen twee keer: onder `@media (prefers-color-scheme: dark)` en onder `[data-theme='dark']`. Pas ze op beide plaatsen aan.

## Structuur

```
src/
  content/chapters/<module>/<hoofdstuk>.mdx   de hoofdstukken
  content.config.ts                           schema van de frontmatter
  components/                                 Astro-componenten en diagrams/
  data/                                       modules, woordenlijst, Shiki-config
  grammars/al.tmLanguage.mjs                  TextMate-grammar voor AL
  layouts/Base.astro                          app-balk, onderste navigatie, sheet
  pages/                                      Home, modules, hoofdstuk, zoeken, …
  scripts/                                    opslag (localStorage) en app-gedrag
  styles/global.css                           BC-stijl en kleuren
public/                                       iconen en favicon
scripts/                                      content-check, linkcheck, service worker, iconen
```

## Gegevens en privacy

Er is geen backend en geen login. Voortgang, quizscores, bladwijzers, notities en de lijst "Voor achter de pc" staan in `localStorage` van je browser (met een fallback in het geheugen als opslag geblokkeerd is). In **Profiel** exporteer en importeer je alles als JSON, en notities ook als Markdown.

## Iconen opnieuw maken

`node scripts/make-icons.mjs` maakt de PNG-iconen uit `public/favicon.svg`. Daarvoor is Playwright nodig (geen dependency van het project).

## Disclaimer

Een onafhankelijk leerproject. Geen officiële Microsoft-uitgave; Business Central, Visual Studio Code en AppSource zijn merken van Microsoft. Controleer technische details altijd in de documentatie op [Microsoft Learn](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/).
