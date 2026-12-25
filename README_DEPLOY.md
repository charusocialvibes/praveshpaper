# Pravesh Paper Pvt. Ltd. — Official Corporate Website Build

## Brand Design System
Strict alignment to the original **Pravesh Paper** blue-globe logo identity:

| Token | Hex | Purpose |
|---|---|---|
| Deep Blue | `#082B43` | Primary brand colour (utility bar, hero, KPI band, footer, headings) |
| Logo Blue | `#0A5ED7` | Primary buttons, active nav underline, links, card accents |
| Sky Blue | `#00B4FF` | Subtle highlights, hairlines, SVG route arcs, dark-surface icons |
| Light Blue | `#E6F4FF` | Alternate section backgrounds, header divider, soft pills |
| Text Grey | `#4B5563` | Body text & descriptions |
| White | `#FFFFFF` | Dominant surface (header, cards, main content bands) |
| Accent Orange | `#F47732` | Sparing hero primary CTA accent & India map marker |

- **Typography:** `Poppins` (`500–800`) for headings, navigation & buttons; `Inter` (`400–700`) for body text, tables & forms.
- **Header:** Pure `#FFFFFF` background with generous logo spacing, `#082B43` links, `#0A5ED7` active indicator & primary CTA, `#E6F4FF` bottom border.

## Pages
- **`index.html`** — Home (hero w/ HD logo-wrapped truck cutout, faded country-flag marquee, Why Choose Us collage, KPI band, 3-card product families, live 34-grade catalog preview, Mundra & Libaspur hubs, quote band, SVG trade-routes map, deep-blue footer).
- **`products.html`** — Full **34 core grades** (`11` Printing, `13` Packaging, `10` Specialty) with live category filters & search.
- **`services.html`** — Hub capability matrix & 3-step import flow (**Mundra = exclusive import arrival, clearance, slitting & direct customer dispatch**; **Libaspur = receives stock from Mundra, no direct imports; slitting, sheeting, packaging & rewinding**).
- **`about.html`** — 2002 heritage, 4 core roles, 5 global sourcing markets.
- **`enquiry.html`** — `+91` RFQ form with `?grade=...` pre-fill across all 34 grades + WhatsApp (`+91 95990 82338`) & `sales@praveshpaper.com` dispatch.
- **`contact.html`** — Delhi HQ (`V/2389, Room No. 105 (Mezzanine Floor), Chatta Shahji, Chawri Bazar, Delhi – 110006`), phone, emails, hours & GBP link.
- **`hero-section.html`** — Standalone hero preview.
- **`robots.txt`, `sitemap.xml`, `.htaccess`** — SEO basics & legacy `.php` `301` redirects.

> Exclude `desktop.ini`, `hero-section.html`, and `start-preview-8080.ps1` when deploying to production hosting.
