# Ateco World project map

Start with [AGENTS.md](AGENTS.md) for task-specific rules. This map describes the current site. Update it alongside structural changes.

## Where a request goes

1. [Vite configuration](vite.config.ts) sets up SvelteKit 3, Svelte 5 runes, Tailwind 4, enhanced images, the Vercel adapter and Paraglide. [Inlang settings](project.inlang/settings.json) define English as the base locale and Arabic as the second locale.
2. [The universal reroute hook](src/hooks.ts) removes the locale prefix for route matching. [The server hook](src/hooks.server.ts) passes the localized request to SvelteKit and fills the language and direction placeholders in [the HTML shell](src/app.html).
3. [Root page options](src/routes/+layout.ts) enable prerendering and omit trailing slashes. [The root layout](src/routes/+layout.svelte) loads the global styles, ModeWatcher and document icons resolved with `asset()`. The homepage owns its main landmark. The [homepage hero](src/routes/_home/Hero.svelte) imports both PNGs from its own directory. The enhanced images plugin generates responsive AVIF, WebP and PNG variants. The browser selects the landscape or portrait composition by viewport orientation. The [app layout](<src/routes/(app)/+layout.svelte>) provides a skip link, the [navigation bar](src/lib/components/landing/Navbar.svelte) and a focusable main landmark for the contact card. Both pages use [shared controls](src/lib/components/app/SiteControls.svelte). A localized link works before hydration. After mount, the [language dropdown](src/lib/components/ui/language-switcher/language-switcher.svelte) uses Paraglide and the [theme toggler](src/lib/components/magic/animated-theme-toggler/animated-theme-toggler.svelte) uses ModeWatcher.
4. [Site helpers](src/lib/site.ts) centralize the production origin and localized paths. Public pages supply translated titles and descriptions to [Seo.svelte](src/lib/components/Seo.svelte).

## Route inventory

| Source                                                   | Public paths                          | Behavior                                                       |
| -------------------------------------------------------- | ------------------------------------- | -------------------------------------------------------------- |
| [Homepage](src/routes/+page.svelte)                      | `/`, `/ar`                            | Construction notice and localized contact link                 |
| [Contact card](<src/routes/(app)/links/+page.svelte>)    | `/links`, `/ar/links`                 | Full width, header visible, shared footer omitted              |
| [Web app manifest](src/routes/manifest.json/+server.ts)  | `/manifest.json`, `/ar/manifest.json` | Shared app ID, localized start page and contact shortcut       |
| [RSS](src/routes/rss.xml/+server.ts)                     | `/rss.xml`, `/ar/rss.xml`             | [Questions](src/lib/questions.ts) with localized contact links |
| [Sitemap](src/routes/sitemap.xml/+server.ts)             | `/sitemap.xml`                        | Manifest page discovery and localized alternates               |
| [Crawler instructions](src/routes/robots.txt/+server.ts) | `/robots.txt`                         | Allows crawling and links to the production sitemap            |

## Source and generated files

- When updating the language switcher, preserve its localized trigger label, menu direction, language tags and reduced-motion support. Keep ModeWatcher as the theme store and apply changes synchronously for the circular view transition. The monochrome homepage uses CSS inversion in dark mode.

- Edit [English](messages/en.json) and [Arabic](messages/ar.json) together. Vite compiles them into `src/lib/paraglide/`.
- [components.json](components.json) configures shadcn-svelte Rhea and Lucide. [UI primitives](src/lib/components/ui/) use [shared utilities](src/lib/utils.ts). [Global CSS](src/routes/layout.css) holds brand and theme variables. [Public images](static/images/) include the logo, Apple touch icon and opaque 192px and 512px app icons. Keep the artwork inside the maskable safe zone when replacing them.
- [Package scripts](package.json) provide `pnpm dev`, `pnpm check`, `pnpm lint`, `pnpm build` and `pnpm preview`. No database is required. The current build writes HTML, manifests and crawler files under `.svelte-kit/output/prerendered/pages/`. The Vercel adapter packages the deployment in `.vercel/output/`. See the [Vercel build settings and response headers](vercel.json) and [deployment instructions](README.md#deploying-to-vercel).
- [Codex configuration](.codex/config.toml) registers Svelte and shadcn MCP. Local Graphify outputs include `graphify-out/GRAPH_REPORT.md` and `graphify-out/graph.html`. Keep generated files out of source edits.
