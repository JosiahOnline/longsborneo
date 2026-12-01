# Longs Borneo Travel & Tour

Static Vercel source for [Longs Borneo Travel & Tour](https://www.longsborneotour.com/). The website includes the tour catalogue and four Sandakan wildlife guides.

## Upload to GitHub

1. Create a GitHub repository for the website.
2. Upload the **contents of this folder** to the repository root. Include the entire `dist` folder, `guide-styles.css` within it, `write-pages.cjs`, `guides.cjs`, `package.json`, `vercel.json`, this guide and `.gitignore`.
3. Commit the uploaded files. The repository root should contain `vercel.json` directly, rather than a second enclosing folder.

If using the ZIP, unzip it first. Upload the extracted files, not the ZIP itself.

## Deploy on Vercel

1. In Vercel, add a new project and import your GitHub repository.
2. Keep the Root Directory at the repository root (`./`).
3. The included `vercel.json` supplies these settings:

| Setting | Value |
| --- | --- |
| Framework preset | Other |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | Empty — dependency installation is skipped |
| Environment variables | `SITE_URL` is optional. It defaults to `https://www.longsborneotour.com`. |

4. Choose Deploy. When complete, open the Vercel website address.

All images and the logo are included. Website links and the package link in WhatsApp messages automatically use the domain where the website is running. No ChatGPT/Sites account connection is required by the website.

Configuration references: [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json) and [build settings](https://vercel.com/docs/builds/configure-a-build).

## Make future changes

- `dist/packages.js`: the 11 packages, itineraries and current per-person pricing.
- `dist/booking-info.js`: attraction fees, booking terms and packing information.
- `dist/content.js`: shared text and language copy.
- `dist/app.js`: website interactions and enquiry flow.
- `dist/styles.css` and `dist/base.css`: appearance and responsive layout.
- `dist/assets/`: photos, company logo and photo credits.
- `guides.cjs`: English wildlife guides, attraction source links and related tour IDs.
- `dist/guide-styles.css`: styles for the wildlife guides and the HTML tour content.
- `write-pages.cjs`: generates the homepage, package and guide pages, crawl rules, sitemap, legacy redirects and 404 page.

After editing, run `npm run build` from this folder. No dependency installation is necessary. Vercel also runs this command on deployment.

The `dist` folder contains both the editable static assets and generated pages. Keep it in GitHub; do not add it to `.gitignore`.

## Optional local preview

With Node.js and Python 3 available, run these commands from this folder:

```sh
npm run build
python3 -m http.server 4173 --directory dist
```

Then visit [the local preview](http://localhost:4173). Use a local server; opening the HTML file directly will not resolve the root-relative image and script paths.

## Latest layout refinements

The full footer, social links and floating WhatsApp button appear on the homepage. Package pages end with an enquiry button directly above copyright. The social panel uses compact responsive spacing. Story photo captions use emotional phrases while the section retains its sample-story disclosure. The temple image is a revised AI approximation of the real building’s broad roof and proportions.

## Business address and operation hours

The full office address appears above the operation hours wherever hours are displayed: homepage footer and closing section, package enquiry panel, and enquiry form.

Lot 4, First Floor, Storey Shop Lot,
Taman Suria Batu 6, Jalan Lintas Sibuga,
90000 Sandakan, Sabah, Malaysia.

Monday–Saturday, 9am–5pm (Malaysia Time).

## Current website behavior

- WhatsApp enquiries use **+60138193899**. The visitor reviews the enquiry and sends it in WhatsApp. The website does not process payments or confirm bookings.
- All package prices are per person. Existing sample-review disclosures remain as displayed on the website.
- All 30 travel images are original AI illustrations. Their prompts are in `image-prompts.json`, and image metadata is in `dist/assets/image-provenance.json`. The company logo remains the supplied original. Sample traveller stories are fictional and labelled.
- Footer social links point to https://web.facebook.com/longsborneotours and https://www.instagram.com/longsborneo/. App opening depends on the visitor’s device settings.
- Fonts load from Google Fonts; the photos and logo are served from this project.
- The production build generates canonical URLs, social metadata and structured data. It allows search crawlers, including OAI-SearchBot, and lists the public pages in `/sitemap.xml`. Vercel preview builds set `noindex`.
- This is a standalone static export. Access restrictions are controlled by your hosting settings.

## Search verification after deployment

1. Verify that `/robots.txt`, `/sitemap.xml`, `/guides/` and a guide page respond with HTTP 200 on the public hostname.
2. Submit `https://www.longsborneotour.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Inspect a guide and the LB03 tour to check which canonical URLs Google sees.
3. Use Search Console to track impressions and clicks for the guides. Bing Webmaster Tools reports citations in supported AI answers under [AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c).

The existing production Vercel project builds the `main` branch of [JosiahOnline/longsborneo](https://github.com/JosiahOnline/longsborneo). Use that repository to update the public site.
