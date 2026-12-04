# Vineyard TTC website: Next.js reconstruction

A faithful rebuild of **https://www.vineyardttc.co.ke** (originally Joomla/PHP) in Next.js 16. The original site is the specification. This project replaces the technology, not the design, content or branding.

## Status

| Stage | State |
| --- | --- |
| 1. Website inspection | ✅ Complete. See [docs/website-audit.md](docs/website-audit.md) |
| 2. Asset and content collection | Pending (assets already downloaded to `reference/original-assets/`) |
| 3. Next.js setup | Pending |
| 4. Reconstruction | Pending |
| 5. Functionality | Pending |
| 6. QA | Pending |
| 7. Final report | Pending |

## Repository layout

```
docs/                       Audit, inventories, design reference, route mapping
reference/pages/            Captures of every original page: page.html, text.txt, data.json,
                            desktop-1440.png, mobile-390.png
reference/original-assets/  Original images, CSS and fonts exactly as served (not committed; see below)
```

`reference/original-assets/` holds about 67 MB of full-resolution originals. It is git-ignored to keep the history small; the images will be committed once, under `public/images/`, in Stage 2.

## Documentation

- [Website audit](docs/website-audit.md)
- [Content inventory](docs/content-inventory.md)
- [Asset inventory](docs/asset-inventory.md)
- [Design reference](docs/design-reference.md)
- [Route mapping](docs/route-mapping.md)

Installation and development instructions will be added in Stage 3.
