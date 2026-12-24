# Char42

**Software that respects you.**

Char42 makes Mac, iPhone and iPad apps for client work, travel and photos. It is a brand of ToolBlazer Limited in Auckland, New Zealand. The website is static. All artwork, icons and type are served locally. It has no analytics, advertising, cookie storage, third-party scripts or form backend.

See the [Char42 design system](docs/design-system.md) for brand voice, logo usage, illustration, colour, typography, components and accessibility checks.

## Preview

Run this from the repository root and visit [localhost:4182](http://localhost:4182/).

```sh
python3 -m http.server 4182 --bind 127.0.0.1 --directory public
```

Serve only `public/` at the root of a static host. No install, environment variables or build step are required. The canonical link, social image, `robots.txt` and `sitemap.xml` all use `https://www.char42.com/`. Update them together if the domain changes. The host serves [404.html](public/404.html) for missing pages. Check the host's logs, cookies and analytics settings against the website privacy disclosure.

### Compare hero artwork

The [review page](docs/hero-options/index.html) loads the actual homepage and switches its hero artwork for local review. The alternatives and review controls stay outside the published directory.

Run these commands from the repository root, then [open the comparison](http://localhost:4183/docs/hero-options/). Select A–G and toggle **Phone view** on a desktop. Both the review and homepage open on G, City of Sails. Options A–F show the previous eight-spoke mark.

```sh
preview_dir=$(mktemp -d)
ln -s "$PWD/public" "$preview_dir/public"
ln -s "$PWD/docs" "$preview_dir/docs"
python3 -m http.server 4183 --bind 127.0.0.1 --directory "$preview_dir"
```

## Editing

- [index.html](public/index.html) contains the copy, product and support links, pricing, privacy disclosure and contact details. When an app ships or changes, compare its card with the product site and update the icon, screenshot, availability and pricing.
- [site.css](public/site.css) contains the design and responsive layouts. [site.js](public/site.js) handles the mobile menu.
- [apps](public/apps) contains icons and screenshots from the Konbito, Noon Penny and Culliper websites. The AI-generated City of Sails illustration has [panoramic](public/city-of-sails.webp) and [phone](public/city-of-sails-mobile.webp) compositions inspired by Auckland.

## Brand

The asterisk is ASCII character 42. Its four orange and two teal spokes also read 4 and 2. The name also nods to Douglas Adams’ *The Hitchhiker’s Guide to the Galaxy*. Use the mark alone for avatars and favicons, and the wordmark for introductions. Keep at least half a mark’s width clear around the logo.

| Asset | Files |
| --- | --- |
| Primary logo | [SVG](public/brand/char42.svg) · [PNG](public/brand/char42.png) |
| Logo on dark backgrounds | [SVG](public/brand/char42-light.svg) · [PNG](public/brand/char42-light.png) |
| Standalone mark | [SVG](public/brand/asterisk.svg) · [Avatar](public/brand/avatar.png) · [Favicon](public/brand/favicon.svg) |
| Social preview | [1200 × 630 JPG](public/brand/social.jpg) |

Use ink `#151614` for text, vermilion `#FF4B12` and teal `#0B7A78` for the mark, and sky `#FEEFD9` and paper `#FFFCF6` for backgrounds. The logo uses outlined Manrope ExtraBold. The site uses self-hosted Manrope for headings and Inter for text, both under the SIL Open Font License ([Manrope](public/fonts/OFL-Manrope.txt), [Inter](public/fonts/OFL.txt)).

The [brand kit](Char42-brand-kit.zip) contains the logo, social and hero files. Rebuild it when any of them change.

## If the operator changes

The studio and product identity can remain in place. In the studio section and footer of [index.html](public/index.html), update the founder, company attribution, copyright line, company link, displayed address, mailto target and privacy wording together. Review the separate product sites, store listings, support mailboxes and billing details as part of that change. Editing this repository only changes the studio website.
