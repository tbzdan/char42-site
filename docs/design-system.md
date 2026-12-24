# Char42 design system

![Char42](../public/brand/char42.svg)

**Software that respects you.**

Char42 is where ToolBlazer Limited makes apps for individuals: Mac, iPhone and iPad apps for client work, travel and photos. The site should help someone understand what each app does, what happens to their data, what they’ll pay, and who stands behind the product.

This guide covers the studio website and shared brand assets. Each app keeps its own icon, visual identity and product site. The working examples live in [index.html](../public/index.html), [site.css](../public/site.css) and [site.js](../public/site.js).

## Voice and trust

Use plain New Zealand English, sentence case, and direct verbs. Write as “we” to a person addressed as “you”. Keep the humour in the story of the name. Be precise about purchases, permissions and data.

| Topic | How to write it | Example |
| --- | --- | --- |
| Introduction | Say what the apps are for and what they share. Avoid “boutique”, “studio for hire” language and unsupported claims. | “Mac, iPhone and iPad apps for client work, travel and photos.” |
| Availability | Label anything people can’t download yet. Use the future tense for its price. | “Mac · Coming soon” |
| Privacy | Explain what happens to a specific kind of data and where. | “Your photos are analysed on your Mac.” |
| Accounts | Say “no account needed”. Avoid “no account” and “no sign-up”, because Noon Penny’s optional Split feature uses an account and keeps groups on our server. | “No account needed, no subscription.” |
| Choice | Say who makes the final decision. | “Culliper suggests the best photo in a burst, and you decide what to keep.” |
| Pricing | Distinguish free features, trials, one-time purchases and renewals. Name paid features as paid. | “World clocks and currency conversion, free. Pro adds a call planner, units and tax-free price estimates.” |
| Ownership | Keep the operator visible and the contact address easy to find. | “Char42 is a brand of ToolBlazer Limited.” |

Write **Char42**, **ToolBlazer Limited**, **Konbito**, **Noon Penny** and **Culliper** with that capitalisation. Keep Char42 as the public name. Only change the operator attribution when ownership changes. Keep the footer, contact address, privacy wording and product disclosures consistent.

## Char42, its apps and ToolBlazer

ToolBlazer Limited is the company. Char42 is its brand for individuals. ToolBlazer’s own name is for people who run Salesforce. An app belongs to Char42 when one person chooses it, pays for it and uses it on their own device.

Each app keeps its own name, icon and website. Connect it to Char42 in the same three places:

| Place | Text |
| --- | --- |
| Website header or introduction | by Char42 |
| Website footer | A [Char42](https://www.char42.com/) app. © 2026 ToolBlazer Limited |
| App Store description, last line | Made by Char42, a brand of ToolBlazer Limited in Auckland, New Zealand. |

Write **ToolBlazer Limited** in full wherever the company is named. Avoid “Toolblazer” and “Toolblazer Ltd”.

## Logo and artwork

The asterisk is ASCII character 42. Four orange spokes are joined and two teal ones lift away, so the mark also reads 4 and 2. The number nods to Douglas Adams’ *The Hitchhiker’s Guide to the Galaxy*. Save the story for the studio section.

- Use the [primary wordmark](../public/brand/char42.svg) on light backgrounds and the [light wordmark](../public/brand/char42-light.svg) on ink. The lettering is outlined Manrope ExtraBold. Use the supplied artwork so its spacing stays intact.
- The [mark](../public/brand/asterisk.svg) has six square-ended spokes at 60° intervals on a 112-unit square. Each spoke is 18 units wide and reaches 56 units from the centre. The teal spokes point to 0° and 60° and start 20 units from the centre.
- Use teal `#0B7A78` on light backgrounds and `#35B8AD` on dark ones. The [favicon](../public/brand/favicon.svg) switches with the browser’s colour scheme.
- Use the mark alone for the favicon, [avatar](../public/brand/avatar.png), the hero illustration and the studio section. Don’t repeat it as a bullet or a pattern.
- The mark has not had a trademark check. Get one in each launch market before the first app ships.
- Keep clear space around the wordmark equal to at least half the asterisk’s width. Preserve the aspect ratio, orientation, colours and the gap around the teal spokes. Avoid effects, extra outlines and added product names.
- The header wordmark scales from 136 to 194 px on desktop, about 115 px on phones. The footer uses the light version at 120 px.

### Hero illustration

![Four yachts in Auckland Harbour with Rangitoto to the left, the skyline in the middle and flowering pōhutukawa to the right](../public/city-of-sails.webp)

**City of Sails** is the homepage illustration. Four white yachts cross a harbour inspired by Auckland, with Rangitoto behind the city, the Sky Tower near the centre and pōhutukawa on the right. The scene is AI-generated, and the footer says so. The mark was drawn separately and added. Say “inspired by Auckland” and avoid naming a lookout.

- Keep the mark clear of clouds, buildings and leaves. Leave the upper left empty for the headline.
- Anchor the image to the bottom right. Fade the top 13% into the sky background, or 14% on phones.
- From 681 to 920 px, use 112% image width with a 3% overhang on the right. At 680 px and below, switch to the [phone composition](../public/city-of-sails-mobile.webp) at full width below the call to action.
- Keep the phone image near 100 KB and the desktop image under 150 KB. Keep all text in HTML.

The [comparison page](../README.md#compare-hero-artwork) keeps six earlier options: [Harbour](hero-options/harbour.webp), [Lighthouse](hero-options/beacon.webp), [Southern Alps](hero-options/alpine.webp), [Orbit](hero-options/orbit.webp), [Waitematā](hero-options/skyline.webp) and [Rangitoto](hero-options/rangitoto.webp). They show the previous eight-spoke mark, so repaint it before using one.

When the illustration changes, update its filename and dimensions, the [social preview](../public/brand/social.jpg) at 1200 × 630, its alternative text and the brand kit together.

## Colour

Use the CSS custom properties in the first seven rows for shared surfaces and text. Other values are local to their components or artwork.

| Role | Value | Application |
| --- | --- | --- |
| Ink · `--ink` | `#151614` | Headlines, primary button, footer |
| Vermilion · `--orange` | `#FF4B12` | Four spokes of the mark, headline full stop |
| Teal · `--teal` | `#0B7A78` | Two spokes of the mark, primary button hover |
| Text · `--text` | `#3A3B38` | App descriptions and editorial copy |
| Sky · `--sky` | `#FEEFD9` | Hero and studio backgrounds |
| Paper · `--paper` | `#FFFCF6` | Main background and light text on ink |
| Divider · `--rule` | `#DEDBD2` | Lines between mobile menu items |
| Teal on dark | `#35B8AD` | Two spokes of the mark on ink |
| Focus | `#1677DC` | Keyboard outline |
| App backgrounds | `#EEEBFA` / `#E1F0EA` / `#FAEDD5` | Konbito / Noon Penny / Culliper |
| Footer secondary text | `#DDDCD5` | Support, privacy and company copy |

Use ink for readable text on pale backgrounds. Reserve vermilion for emphasis and decoration. Keep app names and platform labels visible so colour never carries the meaning alone.

## Typography

Headings and the footer email use [Manrope Bold](../public/fonts/manrope-bold.woff2), which matches the wordmark. Everything else uses [Inter](../public/fonts/inter.woff2) at 400 or 600. Both are served locally, with Helvetica Neue, Arial and sans-serif fallbacks. Keep each licence with its font: [Inter](../public/fonts/OFL.txt) and [Manrope](../public/fonts/OFL-Manrope.txt). Fluid sizes list minimum, preferred and maximum.

| Element | Font and weight | Size | Line height | Letter spacing |
| --- | --- | --- | --- | --- |
| Hero heading | Manrope 700 | `clamp(3.75rem, 5.7vw, 6.5rem)` | 1.02 | −0.04em |
| Section heading | Manrope 700 | `clamp(2.1rem, 3.1vw, 3.25rem)` | 1.12 | −0.035em |
| Subheading | Manrope 700 | `clamp(1.3rem, 1.6vw, 1.6rem)` | 1.25 | −0.02em |
| Footer email | Manrope 700 | `clamp(1.6rem, 4.4vw, 4.5rem)` | 1.2 | −0.02em |
| Hero introduction | Inter 400 | `clamp(1.1rem, 1.36vw, 1.5rem)` | 1.5 | normal |
| Body | Inter 400 | 1.08rem | 1.6 | normal |
| Navigation, button, status | Inter 600 | 0.9–1.15rem | normal | normal |

Break the headline after “that”. On phones the hero heading is 12.4vw and section headings are `min(8.8vw, 2.1rem)`. No italic font is loaded, so put book titles in quotation marks. Keep “New Zealand” together and limit longer paragraphs to 56ch.

## Layout and components

Align the wordmark, headline and section titles to the same left edge. Use generous vertical spacing between sections and tighter spacing within each group. The principles and studio sections use `clamp(3.5rem, 6vw, 6.5rem)` vertical padding. App cards have 1.4rem corners and a fluid 1–2rem gap.

| Viewport | Container | Layout |
| --- | --- | --- |
| Above 1100 px | 85%, capped at 1340 px | Three cards and three principles. The studio section has two equal columns. |
| 921–1100 px | 89% | The same columns with tighter card spacing. |
| 681–920 px | 90% | Stack cards and columns. Each card puts its screenshot on the right. |
| Up to 680 px | 87% | One column. Menu button, artwork below copy and screenshot below each description. |

- **Masthead.** The wordmark returns to the top. The section links, including Contact, sit on the right.
- **First screen.** At 1440 × 900 the app names and icons must be visible below the hero.
- **Primary action.** Use one ink pill with white text and a downward arrow. “See the apps” goes to the product list.
- **Arrows.** Up-right means the link leaves the site. Down and up move within the page. Email links have no arrow.
- **App cards.** Make the whole card one link to the product site. Include the current app icon, name, one description, supported platforms, availability and a real screenshot. Replace “Coming soon” with an App Store link at launch.
- **Screenshots.** Crop to 16:10 and export at 880 × 550. Show only features the description mentions, and write alternative text that says what the app is doing.
- **Principles.** Pair each promise with a specific fact from an app. Use three columns with no icons.
- **Studio.** Name the founder, explain ToolBlazer’s role and tell the story of the mark.
- **Footer.** Show the email address, app support links, website privacy text and company details without anything to expand.

## Interaction and release checks

1. Navigate by keyboard from the skip link through the footer. Preserve the 3 px focus outline with 5 px offset. The 44 px menu button reports its expanded state. Escape closes the menu and returns focus. Keep navigation available with scripts disabled.
2. Use 200–250 ms transitions for hover feedback. The card rises 5 px and arrows move 3 px. With reduced motion enabled, remove transitions and smooth scrolling.
3. Check 320, 390, 768, 1024 and 1440 px widths, the 680/681 px breakpoint, and browser zoom. Look for text touching the illustration, clipped controls, horizontal scrolling and missing focus rings.
4. Compare each card with its product site: icon, availability, platforms, free and paid features, and support link. Repeat this for every app release. Keep the search description and social preview aligned with the visible copy.
5. Inspect network requests and storage on the deployed site. Serve fonts and artwork locally. Keep analytics, tracking pixels and cookies out of the experience. Check what the host logs before publishing the privacy notice.
