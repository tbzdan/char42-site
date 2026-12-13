# Char42 design system

![Char42](../public/brand/char42.svg)

**Software that respects you.**

Char42 is a boutique software studio in Auckland, New Zealand. The site should help someone understand what each app does, what happens to their data, what they’ll pay, and who stands behind the product.

This guide covers the studio website and shared brand assets. Each app keeps its own icon, visual identity and product site. The working examples live in [index.html](../public/index.html), [site.css](../public/site.css) and [site.js](../public/site.js).

## Voice and trust

Use plain New Zealand English, sentence case, and direct verbs. Write as “we” to a person addressed as “you”. Keep the humour in the story of the name. Be precise about purchases, permissions and data.

| Topic | How to write it | Example |
| --- | --- | --- |
| Studio | Describe the craft and location. Leave headcount, funding and unsupported claims of longevity out of the introduction. | “Char42 is a boutique software studio in New Zealand.” |
| Privacy | Explain what happens to a specific kind of data and where. | “Culliper analyses photos on your Mac.” |
| Time | Show the exact step a person saves. | “One keyboard shortcut opens Konbito with the cursor ready for your first word.” |
| Choice | Say who makes the final decision. | “Culliper suggests a photo. You decide which ones to keep.” |
| Pricing | Distinguish free features, trials, one-time purchases and renewals. Verify each claim with the product owner when plans change. | “In Noon Penny, world clocks and currency conversion are free. If you need the Pro tools, you pay once.” |
| Ownership | Keep the operator visible and the contact address easy to find. | “Char42 is a brand of ToolBlazer Limited.” |

Write **Char42**, **ToolBlazer Limited**, **Konbito**, **Noon Penny** and **Culliper** with that capitalisation. Keep Char42 as the public name. Only change the operator attribution when ownership changes. Keep the footer, contact address, privacy wording and product disclosures consistent.

## Logo and artwork

The asterisk is ASCII character 42. The number also nods to Douglas Adams’ *The Hitchhiker’s Guide to the Galaxy*. The logo works without an explanation. Save the story for the studio section.

- Use the [primary wordmark](../public/brand/char42.svg) on light backgrounds and the [light wordmark](../public/brand/char42-light.svg) on ink. The lettering is outlined Manrope ExtraBold. Use the supplied artwork so its spacing stays intact.
- The [mark](../public/brand/asterisk.svg) has eight square-ended spokes at 45° intervals. Its stroke is 16 units across a 112-unit square. Use it alone for the favicon, [avatar](../public/brand/avatar.png) or a decorative accent.
- Keep clear space around the wordmark equal to at least half the asterisk’s width. Preserve the aspect ratio, upright orientation and orange mark. Avoid effects, extra outlines and added product names.
- The header wordmark scales from 136 to 194 px on desktop, about 115 px on phones and 101 px on narrow phones. The footer uses the light version at 120 px.

### Hero direction

![Four yachts in Auckland Harbour with Rangitoto to the left, the skyline in the middle and flowering pōhutukawa to the right](../public/city-of-sails.webp)

**City of Sails** is the homepage illustration. Four white yachts cross the harbour at different distances. The largest heads away from the city, its wake pointing back towards the waterfront. The boats suggest Char42’s apps travelling from Auckland to people around the world. Let the illustration tell that story without a caption or labels on the sails.

Use a panoramic print around 2.35:1 with warm paper, visibly textured ink and a strong horizon. Leave the top edge and upper left clear for the masthead and headline. Place the asterisk in the right half. The scene can overlap the symbol in an illustration. Keep the standalone logo intact.

| Option | Concept | Detail to check at phone width |
| --- | --- | --- |
| [A · Harbour](hero-options/harbour.webp) | A quiet Auckland coastline. | The sailboat remains visible. |
| [B · Lighthouse](hero-options/beacon.webp) | A coastal landmark and a path to the light. | The lighthouse and asterisk read separately. |
| [C · Southern Alps](hero-options/alpine.webp) | A mountain range with the asterisk rising behind it. | The peaks frame the lower spokes. |
| [D · Orbit](hero-options/orbit.webp) | A lunar landscape that connects to the name. | The astronaut stays inside the right edge. |
| [E · Waitematā](hero-options/skyline.webp) | A city skyline across the harbour, with Rangitoto under the asterisk. | Keep clear sky between the Sky Tower and the orange spokes. |
| [F · Rangitoto](hero-options/rangitoto.webp) | The asterisk rises over the island, framed by flowering pōhutukawa and the distant city. | Keep the Sky Tower visible on the left and the tree on the right. |
| [G · City of Sails](../public/city-of-sails.webp) | Current homepage. Rangitoto sits behind the city on the left, the Sky Tower near the centre and pōhutukawa on the right. | Use the [phone artwork](../public/city-of-sails-mobile.webp) so all four yachts remain in view. |

The Auckland options adapt the layered greens of the Southern Alps print. They combine landmarks in a stylised panorama. When describing these scenes, say “inspired by Auckland” and avoid naming a specific lookout.

Anchor the image to the bottom right. Fade the top 13% into the sky background, increasing to 14% on phones. From 681 to 920 px, use 112% image width with a 3% overhang on the right. At 680 px and below, switch to the 5:4 composition at full width below the call to action. Keep all text in HTML.

Use the [local comparison page](../README.md#compare-hero-artwork) to review the same headline with each option. Only the chosen asset belongs in the public site. When changing it, update its filename and intrinsic dimensions, the [social preview](../public/brand/social.jpg) at 1200 × 630, its alternative text, and the brand kit together.

## Colour

Use the CSS custom properties in the first five rows for shared surfaces and text. Other values are local to their components or artwork.

| Role | Value | Application |
| --- | --- | --- |
| Ink · `--ink` | `#151614` | Headlines, primary button, footer |
| Vermilion · `--orange` | `#FF4B12` | Asterisk, headline full stop, footer arrow |
| Sky · `--sky` | `#FEEFD9` | Hero and studio backgrounds |
| Paper · `--paper` | `#FFFCF6` | Main background and light text on ink |
| Divider · `--rule` | `#DEDBD2` | Rules between sections and menu items |
| Secondary text | `#393936` / `#3C3E3C` | App descriptions / editorial copy |
| Blue | `#164674` / `#123C66` | Orbital artwork / primary button hover |
| Focus | `#1677DC` | Keyboard outline |
| App backgrounds | `#EEEBFA` / `#E1F0EA` / `#FAEDD5` | Konbito / Noon Penny / Culliper |
| Footer secondary text | `#DDDCD5` | Operator and privacy copy |

Use ink for readable text on pale backgrounds. Reserve vermilion for emphasis and decoration. Keep app names and platform labels visible so colour never carries the meaning alone.

## Typography

Use [Inter Variable](../public/fonts/inter.woff2) locally with Helvetica Neue, Arial and sans-serif fallbacks. Keep its [font licence](../public/fonts/OFL.txt) with the file. Sizes below are CSS values. Fluid sizes list minimum, preferred and maximum.

| Element | Size | Weight | Line height | Letter spacing |
| --- | --- | --- | --- | --- |
| Hero heading | `clamp(4rem, 7.05vw, 7.6rem)` | 580 | 0.99 | −0.065em |
| Hero introduction | `clamp(1.125rem, 1.43vw, 1.55rem)` | 400 | 1.48 | −0.023em |
| Section heading | `clamp(2.5rem, 3.6vw, 3.9rem)` | 580 | 1.08 | −0.062em |
| Subheading | `clamp(1.4rem, 1.95vw, 2.2rem)` | 580 | normal | −0.045em |
| Body | 1.1rem | 400 | 1.58 | −0.018em |
| Platform line | 0.9rem | 540 | normal | −0.015em |
| Footer email | `clamp(1.5rem, 6vw, 6.75rem)` | 490 | normal | −0.065em |

Break the headline after “that”. On phones use 13.3vw with a 1.025 line height, 2.4rem section headings and 1.025rem editorial copy. Keep “New Zealand” together. Aim for three to four lines of introductory copy and limit longer paragraphs to 56ch. App headings cap at 1.875rem on wide screens.

## Layout and components

Align the wordmark, headline and section titles to the same left edge. Use generous vertical spacing between sections and tighter spacing within each group. The main two-column sections use `clamp(4rem, 7.5vw, 9rem)` vertical padding. App cards have 1.4rem corners and a fluid 1–2rem gap.

| Viewport | Container | Layout |
| --- | --- | --- |
| Above 1100 px | 85%, capped at 1340 px | Three cards. Editorial columns use 42% and 52% with a 6% gap. |
| 921–1100 px | 89% | Keep three cards with compact icon and title rows. |
| 681–920 px | 90% | Stack titles under icons. Editorial columns use 36% and 54% with a 10% gap. |
| Up to 680 px | 87% | One column. Menu button, artwork below copy and icon beside app title. |
| Up to 360 px | 87% | Reduce wordmark, card padding and icon size. Keep contact visible. |

- **Masthead.** The wordmark returns to the top. Centre the section links on desktop. Give “Get in touch” an outlined pill that leads to the footer.
- **Primary action.** Use one ink pill with white text and a downward arrow. “Explore our apps” goes to the product list. Keep button labels specific and short.
- **App cards.** Make the whole card one link to the product site. Include the actual app icon, name, one task-focused description, supported platforms and an up-right arrow. Use an empty alt attribute when the adjacent title names the icon.
- **Principles.** Pair each promise with a concrete example. Use decorative asterisks, a short heading and one paragraph per principle.
- **Studio.** Pair the [orbit illustration](../public/brand/orbit.svg) with the location and origin story. Keep the illustration decorative.
- **Footer.** Show the email address as a selectable mail link. Keep the operator attribution, expandable website privacy notice and back-to-top link within reach.

## Interaction and release checks

1. Navigate by keyboard from the skip link through the footer. Preserve the 3 px focus outline with 5 px offset. The 44 px menu control reports its expanded state. Escape closes the menu and returns focus. Keep navigation available with scripts disabled.
2. Use 200–250 ms transitions for hover feedback. The card rises 5 px and arrows move 3 px. With reduced motion enabled, remove transitions and smooth scrolling.
3. Check 320, 390, 768, 1024 and 1440 px widths, the 680/681 px breakpoint, and browser zoom. Look for text touching the illustration, clipped controls, horizontal scrolling and missing focus rings.
4. Verify product links, platform names, pricing examples and email. Keep the search description and social preview aligned with the visible copy.
5. Inspect network requests and storage on the deployed site. Serve fonts and artwork locally. Keep analytics, tracking pixels and cookies out of the experience. Check what the host logs before publishing the privacy notice.
