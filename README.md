# Redbud Community Church: design preview

Design preview prepared by Premier Code Inc.

Redbud Community Church is a **fictional** church, invented for a generic demo shown to churches in
the Dallas–Fort Worth area. Every name, time, event and contact detail on these pages is a sample.

**Preview URL:** https://church.premiercodeinc.com/

## The three options

| Option | Concept | Link |
|---|---|---|
| Option A | **Gather.** Cinematic worship-atmosphere video framed in warm earth-dusk tones, light afterglow sections and a big welcoming headline. | https://church.premiercodeinc.com/option-a/ |
| Option B | **Front porch.** Neighborly and warm, with a haint-blue porch-ceiling palette, redbud and porch green, slab headings, a few hand-drawn touches and Plan your visit at the center. | https://church.premiercodeinc.com/option-b/ |
| Option C | **Modern minimal.** Black and white with one redbud magenta accent, a bold type grid and sermon art treated like album covers. | https://church.premiercodeinc.com/option-c/ |

Switch between them with the Option A / B / C control at the bottom-left of every page. Photo and
video credits are at https://church.premiercodeinc.com/credits.html.

## To confirm with the client

Every item below is marked `<!-- PLACEHOLDER -->` in the pages, and each one needs the church's real content:

- Church name, logo and brand colors
- Street address, map and directions (the pages show "Rockwall, TX" only)
- Sunday service times (sample: 9:00 and 10:45 AM) and service length (sample: about 70 minutes)
- Arrival, parking, coffee and what-to-wear details
- Kids ministry age groups, check-in process and safety practices
- Student ministry night and time (sample: Wednesdays at 6:30 PM)
- Latest sermon title, speaker, passage and length, and the current series name and description
- The sermon video (the preview plays a stock clip with no audio)
- Upcoming events, dates and times
- Small group and serve team details
- Statement of belief (the preview shows a placeholder statement)
- Giving: platform and wording (the button is labeled "Preview only")
- Leadership names and roles (the preview uses fictional sample names, without photos)
- Phone and email (the preview uses (972) 555-0119 and hello@example.com)
- Service-area cities
- Plan your visit form: fields, and who receives submissions
- reCAPTCHA v3 keys (the form shows a placeholder only)
- Photos of the church's own people and building, with consent, to replace the stock images

## Remove at launch

- [ ] The option switcher: the `REMOVE AT LAUNCH` block before `</body>` in each option, and the CSS that compensates for it at the end of each `styles.css`
- [ ] The two options the client does not choose, and the root redirect page
- [ ] The "Design preview" bar and every "Sample" label
- [ ] `<meta name="robots" content="noindex, nofollow">` on every page
- [ ] The `robots.txt` block (`Disallow: /`)
- [ ] Stock photos the church replaces, and their lines on `credits.html`

Do not remove `noindex` or the `robots.txt` block until the client has signed a project.
