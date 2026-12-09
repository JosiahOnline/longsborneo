# Wildlife guide articles

Each folder under this directory is a guide. Its name becomes the URL slug at `/guides/<slug>/`. The build discovers the folders and renders their `content.json` files through `wildlife-guide.cjs`.

## Add a guide

1. Copy an existing `content.json` into a new folder. Update the title, description, section copy, sources, artwork and five Discovery Trail questions. Each question has three choices and a zero-based correct answer index.
2. Set `indexImage` for the guides listing and fill in the required `seo` fields below. Set `tourSlugs` to link the article from relevant tours.
3. Set `hero.image` and `hero.intro` to use the standard hero. Optionally set `hero.title` and `hero.cta`. The two existing guides use their own `hero.html` for their illustrated animations. A new guide can use the standard hero without a guide-specific stylesheet or script.
4. Add artwork in the guide’s public folder. Use `static/guides/<slug>/art/` in the ChatGPT Sites source or `dist/guides/<slug>/art/` in the Vercel checkout. Paths such as `art/portrait.webp` in the content resolve relative to the guide.
5. Run `npm run build`. Check the generated page and its card in the guide index.

The template provides the logo, navigation, section layout, quiz, scroll behaviour, footer and enquiry widget. Copy fields may use inline markup for emphasis and links. Keep each guide’s facts, images and source links in its own folder.

## SEO for each guide

Add an optional `faq` array for practical visitor questions the article has not already answered. Each entry has a plain-text `question` and `answer`, plus a `source` with `label` and `href` for facts visitors may need to verify. Lead with the answer and check current restrictions, payment information and hours with the centre or its official tourism authority. If a useful FAQ overlaps with the article, add a new detail that helps the reader make a decision.

- **`seo.title`** is the unique search title. Use the animal or official destination name and a clear reason to visit, such as “Visitor Guide”. Keep the article’s editorial headline in its existing title and hero fields.
- **`seo.description`** is a unique one- or two-sentence summary. Name the location and describe what the reader will actually learn. Use natural wording and verified details.
- **`seo.image`** is a representative, high-resolution image that loads on the published guide. Use a landscape image suitable for link previews. The template resolves relative paths against the canonical URL and uses the image for social previews and Article structured data.
- The template supplies the canonical URL, indexing metadata and Article markup. Add `schema.datePublished` or `schema.dateModified` only when you have verified dates. An original illustration can represent the article.
- Before publishing, inspect the generated page for the search title, description, canonical, and preview image. On the public production domain, check that the page and image load and that the guide appears in the sitemap.
