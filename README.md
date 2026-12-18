# Lucas de Oliveira | Portfolio

A React portfolio built during the EBAC Full Stack Python course. It shows who I am as a Python back-end developer, the projects that best represent my work, my background, the technologies I use and a quick way to reach me.

**Live site:** https://ilucasoliveira.dev (in English: [/en/](https://ilucasoliveira.dev/en/))

## What's on the site

1. **About me:** role, summary, availability and three clickable proofs on the first screen (live site, demo and tests with CI), plus the quick facts a recruiter looks for.
2. **Projects:** four featured personal projects, three more back-end projects and, in a collapsed group, four front-end projects from the course. Each project opens a dialog with screenshots or diagrams, technical decisions, technologies and links. Links to APIs hosted on Render warn that the first load can be slow.
3. **Background:** data quality experience and education.
4. **Skills:** technologies grouped by area. Each one links to the project where you can see it in use.
5. **Contact:** email (with a copy button), LinkedIn, GitHub, a PDF résumé and a form.

It also has an English version, light and dark themes (the choice is saved in the browser), a menu that follows the scroll, a dedicated mobile menu, full keyboard navigation and a preview image for shared links.

## Projects shown

### Featured

| Project | What it does | Technologies | Links |
| --- | --- | --- | --- |
| BeyondPy | A platform to learn Python by doing, with exercises graded right in the browser and spaced review. | Python, FastAPI, PostgreSQL, WebAssembly, Pyodide, PGlite | [Site](https://beyondpy.com) · [Code showcase](https://github.com/ilucasoliveira/beyondpy-showcase) |
| MySoundPrint | Turns Spotify listening history into personal stats. | FastAPI, PostgreSQL, Redis, OAuth2, React, TypeScript | [Demo](https://mysoundprint.vercel.app/demo) · [API](https://github.com/ilucasoliveira/mysoundprint-api) · [Web](https://github.com/ilucasoliveira/mysoundprint-web) |
| TraceVerdict | A regression harness for AI agents that use tools: it judges each run by the state left in the database, not by what the agent says it did. | Python, FastAPI, PostgreSQL, SQLite, MCP, OpenTelemetry | [Code](https://github.com/ilucasoliveira/trace-verdict) |
| My Own BookShelf | A full stack personal library, with its own shelf for each account. | FastAPI, PostgreSQL, Supabase, React, PWA, Playwright | [Site](https://my-own-bookshelf.vercel.app) · [API](https://github.com/ilucasoliveira/personal-library-api) · [Front end](https://github.com/ilucasoliveira/personal-library-frontend) |

### More back-end projects

| Project | What it does | Technologies | Links |
| --- | --- | --- | --- |
| Pokédex API and Rota151 (EBAC final project) | An API with CRUD, PokéAPI import, caching and authentication, plus the interface that consumes it. | FastAPI, PostgreSQL, Redis, JWT, Alembic, pytest | [Rota151](https://rota151-9ykf.onrender.com) · [Code](https://github.com/ilucasoliveira/pokedex-api) |
| Portfolio Tracker (in progress) | An investment portfolio API that calculates position, average price and profit with B3 quotes. | FastAPI, async SQLAlchemy, PostgreSQL, Redis, JWT, Docker | [Docs](https://portfolio-tracker-api-ojc3.onrender.com/docs) · [Code](https://github.com/ilucasoliveira/portfolio-tracker-api) |
| Book Manager (EBAC) | An API that gained caching, queues, events and centralized logs module by module. | FastAPI, PostgreSQL, Redis, Celery, Kafka, ELK, Docker Compose | [Code](https://github.com/ilucasoliveira/book-manager-api) |

### EBAC course front end

| Project | What it does | Technologies | Links |
| --- | --- | --- | --- |
| Mesa de Casa | An ordering system with three React apps assembled on one screen. | React, Next.js, Module Federation, Webpack 5 | [Code](https://github.com/ilucasoliveira/order-microfrontends) |
| Bora | A travel portal with four Brazilian destinations. | Next.js, TypeScript, CSS Modules | [Code](https://github.com/ilucasoliveira/travel-portal-next) |
| Todo React | A to-do list with filters, counters and a progress bar. | React, Context API, Vitest | [Code](https://github.com/ilucasoliveira/react-todo-advanced) |
| Logbook | An installable journal that works offline. | JavaScript, PWA, Lighthouse | [Code](https://github.com/ilucasoliveira/logbook-pwa) |

## Running locally

You need Node.js 22.12 or later and npm.

```sh
git clone https://github.com/ilucasoliveira/ilucasoliveira.dev.git
cd ilucasoliveira.dev
npm ci
npm run dev
```

Open the address Vite prints, usually http://localhost:5173. There are no environment variables or external services to set up.

To check the code with ESLint:

```sh
npm run lint
```

To build and check the production version:

```sh
npm run build
npm run preview
```

The build goes to the `dist/` folder, and the preview serves that folder at http://localhost:4173 (the English version is at http://localhost:4173/en/).

## Portfolio tech stack

- React 19 and Vite 7
- CSS Modules, one style file per component
- Lucide icons and the Manrope and JetBrains Mono fonts served by the site itself (Fontsource)
- ESLint, run in CI on every pull request and before every deploy
- Automatic deploy on Vercel, with GitHub Actions checking every pull request

## Structure

```text
src/
  App.jsx                 assembles the five sections, the header and the footer
  i18n/                   page language and fixed interface text (PT and EN)
  global.css              fonts, light and dark theme colors, base styles
  data/                   all the site content, kept apart from the interface
    profile.js            personal data, contacts, proofs, experience and education
    projects.js           featured, back-end and front-end projects
    skills.js             skills by area, each linked to a project
    sections.js           section ids and titles (used by the menu)
  hooks/
    useTheme.js           light or dark theme, saved in the browser
    useCurrentSection.js  finds which section is on screen to highlight the menu
  components/
    layout/               header with menu, and footer
    ui/                   reusable pieces: Section, TagList, Badge
    about/                About me and Background
    projects/             featured, cards, collapsed group, details dialog and gallery
    skills/               Skills
    contact/              contact channels and form
en/index.html             English page (same code, different <html lang>)
public/images/            photo and project images
public/og-image*.png      preview images for shared links
```

To add a project, add an object to `src/data/projects.js`, with its text in `{ pt, en }`. The card and the details dialog appear on their own.

## English version

There are two HTML pages (`index.html` and `en/index.html`) that load the same React app. The language comes from the page's `lang` attribute, and the text sits side by side in the data, as in `{ pt: 'Projetos', en: 'Projects' }`. The `localize` function in `src/i18n/index.js` picks the right language. Each page has its own title, description, canonical link and `hreflang`.

## Contact form

The site is static, so the form doesn't depend on a server. It validates name, email and message and, on submit, opens the visitor's email app with the message ready to send to me.

## Deploying on Vercel

The site lives at https://ilucasoliveira.dev, on Vercel. `vercel.json` sets the build (lint, then build, output in `dist`), the redirects from the old site's addresses (`/projetos`, `/inspiracoes`, `/oficina`) and the cache and security headers. Every push to the `main` branch publishes the site, and every pull request gets a preview.

`.github/workflows/ci.yml` runs the same lint and build on each pull request, without publishing.

`vite.config.js` uses `base: './'`, so the same build also works outside the domain root, as on GitHub Pages (`.github/workflows/deploy.yml`).

## Credits

- Photo of [Rio de Janeiro, Botafogo and Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Rio-panorama-Botafogo-Sugarloaf.jpg) by Acediscovery, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), used in the Bora project preview.
- Architecture diagrams and screenshots from my own repositories. API project images marked as illustrations were drawn from each project's code.
- [Lucide](https://lucide.dev) icons and the [Manrope](https://fontsource.org/fonts/manrope) and [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono) fonts via Fontsource.
