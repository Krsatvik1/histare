# Website revisions, December 2026

Source: "Website_Revision_Notes_Final (1).docx" (45 points) and the "Website Testimonials" Google Sheet (21 rows),
both from Gungun Gunani on 13 Dec 2026. Main-page video: https://youtu.be/2EZ-XA0q_yo (the ERBE / Mercedes film,
already embedded on /erbe).

Audit of branch `dev` @ 90030ca, 14 Dec 2026. Work happens on the local branch `revisions/dec-2026`
(not pushed; `dev` may auto-deploy to dev-histare.netlify.app).

**Round 1 (14 Dec 2026), on `revisions/dec-2026`, uncommitted:** rows marked ✅ below are done and checked in the
dev server (desktop 800×600 and mobile 375×812); 🟡 = partly done this round.

Status key:
- **Done**: already true on `dev` before this round
- **Partial**: some of it exists
- **Do now**: no client input needed; in progress on this branch
- **Needs Histare**: blocked on content or assets from the client
- **Needs approval**: the doc asks for options before development

## A. Performance, devices and technical fixes

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 1 | Works on all devices | Partial | Tailwind breakpoints exist; full device QA pass after the layout work. |
| 2 | Mobile home background loads late | 🟡 | Pending a real-phone check. Hero now uses `bg-hero.mp4` (1.9 MB, was 7.3 MB; original kept) with a 39 KB poster, so it shows instantly; forced loader delay cut from 2 s to 0.8 s. Was: Not done | `bg.mp4` is 7.3 MB with no poster, and a forced 2 s loader. Do now: poster frame, smaller mobile encode, preload. |
| 3 | Janky upward scroll | 🟡 | `snap-mandatory` → `snap-proximity` on all 13 pages (likely cause, not yet proven on a phone). Still to do: marquee/image weight, then re-test on a real phone. Was: Not done | 13 pages nest `h-screen overflow-y-scroll snap-mandatory scroll-smooth` containers, plus endless marquees. Do now. |
| 4 | Slow subpage first load | Partial | Only /works uses AVIF/q60. `public/images/art` is 294 MB (PNGs up to 18 MB). Do now: optimised copies (originals kept), lazy loading. |
| 5 | Privacy Policy and Terms both open "Terms of Use" | 🟡 | `/privacy` and `/terms` with own titles + meta; `/term` redirects to `/terms`. Privacy page holds only the one line the site already had. Was: Not done | Do now: separate `/privacy` and `/terms` routes with own titles and meta. **Needs Histare:** Privacy Policy text. |

## B. Branding and logo (Collectors' Affaire, ERBE, The Vitrine, Now and Beyond)

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 6 | Shift the logo higher | Not done | Do with the program-page redesign (E3). |
| 7 | Standard logo / name / tagline lock-up and gaps | Not done | Do with the program-page redesign (E3). |
| 8 | Concept note on the logo page, on a velvet background | Not done | **Needs Histare:** concept-note text per program; velvet texture to source. |
| 9 | High-resolution logos for all categories | Not done | **Needs Histare:** vector/hi-res source logos (current ones are webp/png). |

## C. Navigation and global UI

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 10 | Single dot with ripple, large tap area | ✅ | 64-96 px tap target, reduced-motion fallback. Was: Not done | Do now. |
| 11 | Open menu overlaps the top-left logo | ✅ | Menu items clear the logo; menu scrolls on short screens. Was: Not done | Do now. |
| 12 | Remove "All Works" and "Contact Us" from the menu; remove the All Works page | ✅ | `/works` redirects home; "View All Works" CTAs removed; `/works/[id]` and data kept. Was: Not done | Do now. Keep the artwork data and detail components for Arthakya (F). |
| 13 | Logo as persistent home link; breadcrumbs / Back to Home | ✅ | "← Back to Home" in the footer on every inner page. Was: Partial | Do now: Back to Home link. |
| 14 | Global footer: key-page links, contact once, address + phone, Mailchimp newsletter | 🟡 | One `SiteFooter` (light/dark) on every page: About/Explore links, address/phone/email once, legal links, socials. Newsletter form appears once `NEXT_PUBLIC_MAILCHIMP_ACTION` is set. Older designer brief (`docs/footer_content.md`) also wanted Habitat and GOI logo spots; not added. Was: Partial | Do now: one footer for all pages. **Needs Histare:** Mailchimp form URL; which phone/email is current (site: +91-11-40158326 / info@histare.in; email signature: +91 11 4479 9173 / histare.net). |

## D. Homepage

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 15 | Replace the elephant video with the Mercedes ERBE video | ✅ | Muted looping YouTube embed. A self-hosted MP4 would hide YouTube's player chrome. Was: Not done | Do now: YouTube embed in the Unveiling section, as on /erbe. |
| 16 | Arthakya: selected artworks + one-line description | Not done (marquee of all works) | **Needs Histare:** which artworks, and the dossier one-liner. |
| 17 | Dossier highlights: selected 5 as full images | Not done | **Needs Histare:** which 5 images. |
| 18 | RangaVistra: one-liner + the 4 programs as sub-sections | Partial (4 tiles, no descriptor) | **Needs Histare:** dossier one-liner. |
| 19 | Unveiling Histaire as an infographic | Not done | Design after D15; content from /unveiling. |

## E. Categories, RangaVistra and The Chronicles

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 20 | One-line description on every category / sub-category | Not done | **Needs Histare:** dossier one-liners. |
| 21 | RangaVistra page layout: options for approval first | Not done | **Needs approval:** produce 2-3 layout mockups, no code yet. |
| 22 | Program pages image-led: gallery first, text second | Not done | After E21 approval. Photos exist for ERBE only (`public/Erbe Project Photos`). |
| 23 | "Delve Deeper" instead of "All Artworks", standard across pages | Partial | No "All Artworks" label exists in the current code; **ask Histare** which element they mean (maybe the live site differs from `dev`). |
| 24 | Chronicles visible inline, Edition 1 / Edition 2, divided by a line | Partial (on-page but behind +/- toggles; no edition labels) | Do now for structure. **Needs Histare:** which event is which edition. |

## F. Arthakya and Navankalpa

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 25 | Separate sections, each with its own sub-pages | Not done | Build `/arthakya` and `/navankalpa` reusing `works/data/artworks.js` and the detail page. |
| 26 | All artworks full page, generous space | Partial (`/works/[id]` detail pages) | With F25. |
| 27 | Status and caption alongside each artwork | Partial (`availability` field exists in data) | With F25. |
| 28 | One consistent artwork-details format | Partial (data standardised; homepage cards are not) | With F25. |
| 29 | Arthakya: long concept note, then artworks | Not done | **Needs Histare:** concept note (dossier). |
| 30 | Navankalpa: different layout, more space, videos only here, concept | Not done | **Needs Histare:** concept explanation. |
| 31 | Navankalpa grid alignment, spacing, aspect ratios | Not done | With F25. |

## G. About pages and testimonials

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 32 | Our History: three photos on a timeline + people photos | Not done | **Needs Histare:** photos and dates. |
| 33 | Our Framework: visual, one Vision / Mission / Purpose | Partial (text is there; no visual) | Design the visual. |
| 34 | Our Vision in Action: visual + Our Partnerships | Not done | Do: bring in partners; visual to design. |
| 35 | "The" italic from first render, no animation; add visuals | 🟡 | Transition overlay now italicises The/of/in/and/Our like the page titles. Visuals still to do. Was: Partial | Do now: fix the transition overlay. Visuals later. |
| 36 | Our Essence: alignment and spacing | Not done | Do after a visual check. |
| 37 | Testimonials: photos of the people | 🟡 | Row 21 added; optional `photo` field ready. At 375 px, row 21's card is 692 px vs 487 px for the rest, so the section jumps on that slide and it's up for only 4 s. Needs a decision: approved excerpt, longer dwell, or a carousel redesign. Was: Not done | **Needs Histare:** 21 portraits. Sheet row 21 (Habitat for Humanity) added now; rows 1-20 already on the site. |

## H. Insights and In the Spotlight

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 38 | Insights: open full-page layout, no cards | ✅ | Was: Not done | Do now. |
| 39 | Cover fully on screen + short note; click opens new tab | 🟡 | Full covers, new tab done; `note` field empty until Histare sends notes. Was: Not done | Do now: new tab. **Needs Histare:** the short note per report (11 of 12 have only a type). |
| 40 | Rename "Habitat CTB" → "Building 42 Years of Habitat for Humanity India", category "Coffee Table Book" | ✅ | Was: Not done | Do now. |
| 41 | Articles full screen, channel logo left / headline right, no hashtags, consistent dates; layout schemes | 🟡 | Hashtags removed, dates normalised, links open in new tab. Layout still needs approval. Was: Not done | Do now: remove hashtags and normalise dates. **Needs approval:** layout schemes. |

## I. G.O.I. Recognition and partners

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 42 | Rename to "G.O.I. Recognition" | ✅ | Menu, footer, page transition, Spotlight next-link. Was: Not done | Do now. |
| 43 | Remove the GOI preview; dedicated page | Mostly done (`/goi` exists; no preview found elsewhere) | Confirm with Histare what "preview" refers to. |
| 44 | Partners ordered by importance, key partners more prominent | Not done (two equal marquees) | **Needs Histare:** priority list / top tier. |

## J. Growth, SEO and content

| # | Point | Status before | Plan / notes |
|---|---|---|---|
| 45 | Blog / Journal | Not done | **Needs Histare:** scope; who writes; CMS or markdown. |

## Testimonials sheet

21 rows. Rows 1-20 match `components/landing/testimonial.jsx` word for word. Row 21 (Anand Kumar Bolimera,
National Director, Habitat for Humanity India) was missing and is about 3x longer than the next longest; the
carousel sizes every card to the longest one, so the carousel needs a layout change or an approved shorter excerpt.

## Questions for Histare (draft, not sent)

1. **Contact details:** the site shows +91-11-40158326 and info@histare.in, the Terms page uses info@histare.net, and
   the email signature has +91 11 4479 9173. Which phone and email should the footer show?
2. **Privacy Policy:** please send the full text.
3. **Mailchimp:** the embedded-form action URL for the newsletter list (free tier).
4. **Dossier text:** one-line descriptions for RangaVistra (or RangaVistara? The site uses both spellings), Arthakya,
   Navankalpa and each program; the long Arthakya concept note; the Navankalpa concept explanation; the concept
   note for each program's logo page.
5. **Homepage selections:** which artworks for the Arthakya strip, and which 5 dossier images.
6. **Assets:** high-res/vector logos for the four programs; portraits for the 21 testimonials; three history
   photos with dates plus photos of the people; a self-hosted MP4 of the ERBE film if possible.
7. **Partners:** priority order and which are "key partners".
8. **Insights:** a one-line note for each of the 12 reports.
9. **Chronicles:** which events count as Edition 1 / Edition 2 for each program.
10. **"All Artworks" (E4)** and **"GOI preview" (I2):** where do they see these? Neither exists in the current build.
11. **Blog/Journal:** who will write posts, and how often? (Decides markdown vs a CMS.)
12. **Approvals:** RangaVistra layout options and article layout schemes will be sent as mockups first.
13. **Spotlight link:** the "Noida International Literature Festival" article URL now redirects to a spam domain;
    its "Read more" link is hidden. Please send a working link (or confirm removing the card).

## Pre-ship review (14 Dec 2026)

Independent review before the Vercel preview. Fixed: empty newsletter heading in production (column now hidden
until `NEXT_PUBLIC_MAILCHIMP_ACTION` is set), footer bottom bar wrapping at 768 px, Terms page email now reads from
`lib/contact.js`, testimonial 21 stays up 20 s (others 4 s). Known and left: the menu dot is low-contrast on the dark
program pages; testimonial 21 still changes the section height.

## Round 2 decisions (Satvik, 19 Dec 2026)

Satvik answered every open approval question so round 2 can be built in one go.

- **Point 10 overridden:** no ripple anywhere. The menu trigger is three short elongated bars (hamburger) that fold into a cross. Do not "fix" this back to the client's single-dot wording.
- **Privacy policy (5):** general policy written by us (DPDP Act 2023 / IT Act 2000 basis). Histare's legal adviser should review before it goes live.
- **Contact email:** `info@histare.net` (histare.in has no MX record, so info@histare.in bounced). Phone +91-11-40158326 matches Akhil's signature.
- **Missing copy (8, 18, 20, 29, 30, 39):** we draft it from existing site copy and Histare's May 2026 "Histare Website.xlsx" plan; every drafted line is listed below for Histare to correct.
- **Missing photos (9, 32, 37):** stand-ins. Initials monograms for testimonial people, existing site images on the History timeline, CSS velvet texture for concept notes, current logo files kept.
- **Testimonial #21:** trimmed to a short excerpt in his own words; same 4 s timing as the rest.
- **Catalogue split (25-31):** the 73-work catalogue is split: 2D works (painting, paper, prints, mixed media, digital, photography) join Arthakya; the 12 sculptures join Navankalpa. One work per screen; Arthakya image-left/details-right, Navankalpa large image or video on top with details beneath.
- **RangaVistra (21):** four tall colour panels (2x2 on phones), logo, name, one-liner, "Delve Deeper".
- **Program pages (6-8, 22-24):** logo lock-up placed higher, then full-screen photo gallery, then concept note on velvet, then Chronicles open with editions, then "Delve Deeper" / more programs.
- **Chronicles editions (24):** numbered by date: earliest event = Edition 1.
- **In the Spotlight (41):** one article per screen, publication logo left, headline/date/summary right.
- **Partners (44):** headline row (larger, static): Forbes, Mercedes-Benz, INTACH, IGNCA, The Economic Times, Sotheby's, Artsy; everyone else in a smaller marquee below.
- **Blog (45):** build a simple `/journal` now (posts as files in the code) with one sample post.
- **Newsletter (14):** form built, hidden until a Mailchimp form URL is set in Vercel.
- **Homepage selections (16-17):** we pick the featured Arthakya works and the 5 dossier highlight images, in one editable list.
- **Visuals (19, 33-35):** clean line diagrams in the site's navy and cream.
- **Deploy:** when built and checked, push `dev` and redeploy histare-dev.vercel.app. histare.net is not touched.

### Note to send Histare (when Satvik approves an email)
- The newsletter sign-up needs a Mailchimp account (or a similar service); beyond the free tier this is a paid service on Histare's side.
- The Journal is set up so a developer adds posts. For Histare's team to publish posts themselves, a CMS has to be set up, which takes time and may need a paid plan.

## Round 3 fixes (Satvik's review, 19 Dec 2026)

- **No snapping anywhere.** Pages scroll the window; no inner scroll containers, so one scrollbar.
  Exception kept on purpose: the sideways swipe of the programme photo galleries still lands
  each photo in place (remove `snap-x` in `ProgramGallery.jsx` if that should go too).
- **Menu open locks the page** (`html.menu-open`), so only one scrollbar shows.
- **One page order**, `src/app/lib/siteNav.js`: the menu, footer links and every page's
  back/next are built from it. Unveiling Histare added to the menu, first.
  Order: Unveiling Histare, Our Framework, Our History, The Value of Partnerships, Our Vision in
  Action, Our Essence, Arthakya, Navankalpa, Insights, Journal, In the Spotlight, G.O.I. Recognition.
  Journal posts: back = Journal, next = older post, else In the Spotlight.
- **Page changes:** the rotating logo covers the page (page-out), the next page loads behind it,
  then the loader fades and the page rises in (page-in). Every internal link uses it. Menu and
  programme pages are prefetched. Click-to-content about 0.5–0.7 s (was a fixed 1.7 s+).
- **Same subtext under every page title** (`components/PageSubtitle.jsx`). DRAFT copy — Histare to confirm:
  Unveiling Histare "Stories that span generations"; Our Framework "Vision, mission and purpose";
  Our History "A family legacy, carried forward"; The Value of Partnerships "Building culture together";
  Our Vision in Action "Culture for a sustainable future"; Our Essence "The values we work by";
  Insights "Reports, research and case studies"; Journal "Notes, stories and launches";
  In the Spotlight "Histare in the press"; G.O.I. Recognition "Recognised by the Government of India";
  Contact Us "Write to us, call or visit".
- **Highlights open the same work pop-up** as the Arthakya carousel (shared `WorkPopup.jsx`).
- **Weight:** homepage first load 21 MB → ~10 MB (YouTube player loads when scrolled to; flower
  video 3.2 MB → 0.9 MB; PNGs inside title SVGs re-encoded as WebP, e.g. ERBE.svg 3.4 MB → 0.4 MB).

## Round 4 fixes (Satvik's review, 19 Dec 2026)

- **Top bar is transparent** (a solid bar took too much height). The logo shows near the top of the
  page and when the menu is open; once scrolled, the menu button sits on a small cream disc.
- **Every artwork has its own page and opens it directly.** No pop-ups: clicking a work on the
  homepage (Arthakya strip, Navankalpa strip, Highlights), Arthakya or Navankalpa goes to its work
  page. Commissions and homepage-only works got pages at `/works/<key>` (`collectionOnlyWork` in
  `works/data/collections.js`). Every listed work shows "View the work". Work pages are pre-built.
  `WorkPopup.jsx` removed.
- **Loader waits for every image and autoplay video** on the page, the homepage hero film included
  (`lib/pageReady.js`, 15 s cap so a very slow connection still gets the page).
- **Smoother page changes:** the old page no longer jumps to the top before the next page arrives;
  links are fetched when hovered or touched; privacy and terms are prefetched.
- **Highlights shadow:** lighter on desktop, none on phones.
- **Note to Histare drafted** as a Gmail draft (not sent): Mailchimp prices in INR from
  mailchimp.com/pricing/marketing/?currency=INR on 19 Dec 2026, CMS note, no request for hi-res photos.
