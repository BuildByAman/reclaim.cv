# Reclaim

Static Android app landing page for [reclaim.cv](https://reclaim.cv). The deployable site is in `public/`. No backend or environment variables are required.

## Cloudflare Pages

Connect the GitHub repository to Pages. Select branch `main`, framework preset **None**, root directory **/** and output directory **public**. Leave the build command empty. The files are ready to serve directly.

## Cloudflare Workers Static Assets

Use this as an alternative to Pages. Connect the repo to Workers Builds with build command `npm run build` and deploy command `npx wrangler deploy`. The Worker name is `reclaim-cv`. The root Wrangler config serves public files with extensionless routes and the custom 404 page.

For local development use Node.js 22.12+ or 24 and run:

```sh
npm ci
npm run check
npm run dev
```

To publish manually to Workers, run `npx wrangler login` and then `npm run deploy` from the repository root.

## Domain cutover

Verify the generated Cloudflare URL first. Check the homepage, /privacy, /contact, /sitemap.xml and a missing path. Attach reclaim.cv and www.reclaim.cv through the selected project's custom domain settings. Replace conflicting web records during cutover. Keep email records intact. Verify HTTPS before retiring the previous host.

## Maintenance

Edit HTML and CSS in public. Run `npm test` to check local references. Motion and DM Sans are served locally with their respective licenses. Keep the canonical URLs, sharing metadata and sitemap in sync.
