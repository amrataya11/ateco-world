# Ateco World

A bilingual, prerendered SvelteKit site. See the [project map](PROJECT_STRUCTURE.md) for routes and shared components.

## Developing

Use Node.js 24 and the pnpm version pinned in [package.json](package.json). Run these commands from the repository root.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

## Deploying to Vercel

[vercel.json](vercel.json) selects SvelteKit and runs a frozen install. The build generates the Paraglide modules before type checking. After installing dependencies, run these checks locally.

```sh
corepack pnpm build
corepack pnpm check
```

Use `corepack pnpm preview` to inspect the production site locally. The Vercel adapter writes `.vercel/output/`. Keep it out of Git.

1. Push the source including `pnpm-lock.yaml`, the original homepage PNGs, both message catalogs and the new route files. Import the repository in Vercel with the project root set to this directory.
2. Leave the build and output directory overrides unset in the dashboard. The current app needs no environment variables.
3. Check a preview deployment at `/`, `/ar`, `/links` and `/ar/links`. Verify the language switcher, both manifests, `/robots.txt` and `/sitemap.xml`.
4. Before publishing, confirm that the production domain matches [the canonical origin](src/lib/site.ts) and configure that domain in Vercel. Preview metadata intentionally uses the production origin.

Vercel caches prerendered files for the deployment. Publish a new deployment to update these pages. The adapter gives hashed assets under `/_app/immutable/` a one-year immutable cache lifetime. Keep this policy limited to versioned files.

### Response headers

[The Vercel configuration](vercel.json) lets browsers reuse images under `/images/` for one day and the manifests and `robots.txt` for one hour. Change the image filename for immediate updates. RSS feeds and the sitemap require revalidation. HTML uses Vercel’s default policy.

The site blocks framing, embedded objects, camera, microphone and location access. Review those rules before adding features that need them. Check the deployed headers with `curl -I` on a Vercel preview URL. Local SvelteKit preview does not apply these rules.
