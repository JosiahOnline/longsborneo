# Longs Borneo Wildlife Guide Template

The [Sepilok orangutan guide](./sepilok-orangutan-rehabilitation-centre/content.json) is the reference for the layout, scroll sequence, quiz artwork and visitor sections. Each guide folder becomes a route at `/guides/<slug>/`. The build reads its `content.json` and renders it through `wildlife-guide.cjs`. The shared renderer, stylesheet and script supply the header, sections, quiz controls, footer and enquiry widget. Use each guide’s own facts, wildlife and destination artwork.

## Add a guide

1. Copy the orangutan guide’s content structure into a new folder. Add the new animal, destination, five Discovery Trail questions, visitor guidance, references and relevant `tourSlugs`.
2. Set `indexImage` for the guide index and fill in the required `seo` fields. Use familiar animal and official destination names so readers can recognise the guide.
3. Make an artwork list for every section below before commissioning or generating images. Keep the list with the guide while developing it so that repeats are deliberate.
4. Add artwork under the guide’s public `art/` folder. Use `static/guides/<slug>/art/` in the ChatGPT Sites source and `dist/guides/<slug>/art/` in the local GitHub checkout. A value such as `art/portrait.webp` in `content.json` resolves relative to that guide.
5. Run `npm run build` and follow the checks below in the built guide.

## Section order and artwork

| Section | What to prepare |
| --- | --- |
| Opening hero | An illustrated habitat in layers, with the animal in its natural setting behind the headline and a foreground canopy that crosses the subject as the reader scrolls. Keep the headline, short introduction, location, species label and story link in the established visual positions. |
| Second wildlife scene | A distinct scene revealed by the foreground before the story. Animate the animal moving naturally through the setting. The orangutan guide reveals a family crossing a rail. Choose movement and a setting appropriate to the species, and supply a still version for reduced-motion visitors. |
| The Story | A short headline with character, a short introduction to the animal and setting, then three concise pieces covering the animal and the destination. Use a wide scene that shows the place or the visitor experience and a short factual caption. |
| Did You Know? | A dedicated vertical species portrait, five quiz cards and an animal-specific scorecard medallion. Use the shared progress, flip-card and result layout. |
| What to Expect | Three visitor vignettes. Give each a different image of the activity, wildlife behaviour or view it describes. Add a sourced admission or access note below when it helps visitors plan. Keep it to practical details such as separate tickets or access arrangements. Omit entrance-fee amounts from wildlife articles. Keep the orangutan guide’s rounded vignettes and captions. |
| Planning your visit | One purpose-made planning image and direct guidance readers can use, such as verified times, platforms, access or weather. Use the shared time blocks for schedule details. Match the orangutan guide’s square planning artwork (508 × 508 px) and use the shared rounded frame and responsive column width. Supply square files with explicit matching width and height attributes. When replacing art, crop or redraw it inside that square so the planning image keeps the same proportions on desktop and mobile. |
| Visitor FAQs | Specific questions answered in plain language, with official references for variable visitor information. |
| Responsible Wildlife Watching | Use this exact heading, with “Wildlife Watching” italicised. Prepare the compact square artwork and six practical tips described below. Include authoritative sources and further reading. |
| Closing and related guide | A dedicated closing scene and relevant tour link, followed by a related article with artwork matching the linked species. |

### Hero and scroll sequence

Use a guide-specific `hero.html` for the layered opening and second wildlife scene, with a guide stylesheet and script where needed. Review the orangutan guide’s markup and its scroll sequence before implementing the new guide. Make the foreground pass in front of the animal, finish covering it before changing scenes, and reveal the second scene before `#story`. Keep the second scene’s scenery and movement identifiable at mobile widths. Use `hero.image` and `hero.intro` for the standard static rendering when an animated hero is still being developed. Before publication, check the animated sequence and its still presentation in reduced-motion mode.

### Story copy and captions

Choose a short story headline that reflects the animal, its habitat or the conservation history of the place. Introduce the animal and the setting early in the paragraph. Verify dates and historical details against a source readers can check.

Use `story.caption` for a short, factual caption beneath the main story image. Describe what is happening or identify the setting. Omit labels about the format, such as “illustrated image”, “An illustration of…” and “An illustrated view of…”. Keep descriptive `story.image.alt` for accessibility.

### Discovery Trail and scorecard

Make exactly five Discovery Trail cards. Give each card a theme, question, three choices, a zero-based correct answer index, an explanation and a field note that adds a practical observation. Show each step number once inside its progress circle. Keep the card’s “Discovery 01 · Theme” label the same font size as “Your Discovery Trail” on desktop and mobile.

Use the shared small binoculars icon for the Field note. Set `trail.fieldNoteImage` only for a deliberate guide-specific icon, using a 50 × 50 size and empty alt text when the icon is decorative. If the Field note repeats an etiquette tip, the matching etiquette icon can be used in both places.

Set `trail.scorecard` to artwork created for the guide. Match the orangutan scorecard’s circular wildlife medallion, thin decorative gold rim and clean pale surround. Use a square canvas with the entire rim visible. Feature the guide’s wildlife and habitat within the circle. Use a new composition with its own viewpoint, poses and background. Include descriptive alt text. Keep the image on the left of the result, beside the score, award, five leaf markers and replay link. On mobile, use the shared stacked result. Check the result after completing all five cards and check that the replay link restores the first card.

### Responsible Wildlife Watching

Use the orangutan guide’s six-tip layout. Cover respectful distance, quiet watching, hands-off behaviour, photography, health or another site-specific welfare concern, and leaving no trace. Tailor the wording to the species and the sanctuary’s verified rules. Use the shared two-column layout on desktop and one column on mobile.

Give each tip a small square illustration with an isolated subject, a light ground and the same tonal palette and level of detail across the set. The subject should convey the action, such as quiet observation, keeping a camera flash off or taking litter away. Reuse a matching icon when the advice is identical. Use empty alt text for decorative icons and let the heading and body carry the instruction.

### Artwork reuse

Give the hero, second scene, story, portrait, scorecard, visitor vignettes, planning area and closing scene purpose-made artwork. Reuse selectively when two placements refer to the same depicted subject and the framing suits both. In the orangutan guide, the rail scene appears in a vignette about that same boardwalk, and the distance artwork doubles as the Field note icon. A cover can also serve as a guide index thumbnail or social preview. A general habitat scene is rarely specific enough for several different content sections.

Keep the wildlife anatomy, location details, muted natural colours and field-guide illustration style consistent. Verify any featured species occurs at the destination before using it to illustrate a viewing tip. Check the crops at desktop and phone widths, especially the circular medallion and rounded visitor vignettes. Use descriptive alt text for informational artwork. Keep decorative layers and icons silent for assistive technology.

## SEO for each guide

Add an optional `faq` array for practical visitor questions the article has not already answered. Each entry has a plain-text `question` and `answer`, plus a `source` with `label` and `href` for facts visitors may need to verify. Lead with the answer and check current restrictions, payment information and hours with the centre or its official tourism authority. If a useful FAQ overlaps with the article, add a new detail that helps the reader make a decision.

- **`seo.title`** is the unique search title. Use the animal or official destination name and a clear reason to visit, such as “Visitor Guide”. Keep the article’s editorial headline in its existing title and hero fields.
- **`seo.description`** is a unique one- or two-sentence summary. Name the location and describe what the reader will actually learn. Use natural wording and verified details.
- **`seo.image`** is a representative, high-resolution image that loads on the published guide. Use a landscape image suitable for link previews. The template resolves relative paths against the canonical URL and uses the image for social previews and Article structured data.
- The template supplies the canonical URL, indexing metadata and Article markup. Add `schema.datePublished` or `schema.dateModified` only when you have verified dates. An original illustration can represent the article.

## Check the built guide

- Compare the page with the orangutan guide section by section at desktop and mobile widths. Check the hero cover, the separate wildlife scene and the handoff to The Story.
- Open all five Discovery cards. Check the circle numbers, heading size, Field note icon, scorecard shape, score, leaf markers and replay link. Read the score text in context for references to the wrong destination.
- Review the images alongside their captions and the tips they explain. Check the planned artwork list for any accidental repeats.
- Open any FAQs and key centre, tour and related-guide links. Check the search title, description, canonical and social image. Confirm the production guide appears in the sitemap when it is published.
