# Char42

**Software that respects you.**

Char42 is a boutique software studio in Auckland, New Zealand, and a brand of ToolBlazer Limited. The website is static. All artwork, icons and type are served locally. It has no analytics, advertising, cookie storage, third-party scripts or form backend.

See the [Char42 design system](docs/design-system.md) for brand voice, logo usage, illustration, colour, typography, components and accessibility checks.

## Preview

Run this from the repository root and visit [localhost:4182](http://localhost:4182/).

```sh
python3 -m http.server 4182 --bind 127.0.0.1 --directory public
```

Serve only `public/` at the root of a static host. No install, environment variables or build step are required. Before launch, set the production URL for `og:image` in [index.html](public/index.html) and add a canonical link once the domain is confirmed. Check the host's logs, cookies and analytics settings against the website privacy disclosure.

### Compare hero artwork

The [review page](docs/hero-options/index.html) loads the actual homepage and switches its hero artwork for local review. The alternatives and review controls stay outside the published directory.

Run these commands from the repository root, then [open the comparison](http://localhost:4183/docs/hero-options/). Select A–G and toggle **Phone view** on a desktop. Both the review and homepage open on G, City of Sails.

```sh
preview_dir=$(mktemp -d)
ln -s "$PWD/public" "$preview_dir/public"
ln -s "$PWD/docs" "$preview_dir/docs"
python3 -m http.server 4183 --bind 127.0.0.1 --directory "$preview_dir"
```

## Editing

- [index.html](public/index.html) contains the studio copy, product links, pricing example, privacy disclosure and contact details. Update each app link and icon when the product changes. Confirm the Noon Penny purchase model before publishing.
- [site.css](public/site.css) contains the design and responsive layouts. [site.js](public/site.js) handles the mobile menu and keeps the expanded privacy notice in view.
- [apps](public/apps) contains icons from the Konbito, Noon Penny and Culliper projects. The AI-generated City of Sails illustration has [panoramic](public/city-of-sails.webp) and [phone](public/city-of-sails-mobile.webp) compositions inspired by Auckland.

## Brand

The eight-spoke asterisk is ASCII character 42. The name also nods to Douglas Adams’ *The Hitchhiker’s Guide to the Galaxy*. Use the mark alone for avatars and favicons, and the wordmark for introductions. Keep at least half a mark’s width clear around the logo.

| Asset | Files |
| --- | --- |
| Primary logo | [SVG](public/brand/char42.svg) · [PNG](public/brand/char42.png) |
| Logo on dark backgrounds | [SVG](public/brand/char42-light.svg) · [PNG](public/brand/char42-light.png) |
| Standalone mark | [SVG](public/brand/asterisk.svg) · [Avatar](public/brand/avatar.png) |
| Social preview | [1200 × 630 JPG](public/brand/social.jpg) |

Use ink `#151614` for text, vermilion `#FF4B12` for the mark, sky `#FEEFD9` and paper `#FFFCF6` for backgrounds, and blue `#164674` for the orbital illustration. The logo uses outlined Manrope ExtraBold. The site uses self-hosted Inter under the [SIL Open Font License](public/fonts/OFL.txt).

## If the operator changes

The studio and product identity can remain in place. In the footer of [index.html](public/index.html), update the company attribution, company link, displayed address, mailto target and privacy wording together. Review the separate product sites, store listings, support mailboxes and billing details as part of that change. Editing this repository only changes the studio website.
