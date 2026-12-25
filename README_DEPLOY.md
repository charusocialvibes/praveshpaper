# Pravesh Paper Pvt. Ltd. — Multi-Page Website Build (`Development_and_Builds`)

## What Is Built
- **`index.html`** — Home (utility bar, pure-white logo header, live 28-grade search, royal-blue nav, hero with cropped archive ship banner + GPU 3D hover tilt, 4 overlapping pastel category cards, 5 counters, sidebar preview, Mundra & Libaspur hub cards, 6-step process, illustrative global sourcing SVG map, deep navy footer).
- **`products.html`** — Full **28 core grades** (`9` Printing, `11` Packaging, `8` Specialty incl. `Greaseproof / Parchment / OGR Paper` and `Chapati Wrapper Paper`) with live category filters & keyword search.
- **`services.html`** — Confirmed hub capability matrix (**Mundra = Slitting only**; **Libaspur = Slitting, Sheeting, Packaging & Rewinding**) + 6-step workflow.
- **`about.html`** — Confirmed 2002 heritage, 4 roles, regional sourcing (`US`, `Europe`, `Far East Asia` — mill names private).
- **`enquiry.html`** — `+91` RFQ form with `?grade=...` pre-fill across all 28 grades + direct email/WhatsApp dispatch hook.
- **`contact.html`** — Locked MCA Delhi HQ address (`V/2389, Room No. 105 (Mezzanine Floor), Chatta Shahji, Chawri Bazar, Delhi – 110006, India`), `info@praveshpaper.com`, GBP link, pending markers for phone/WhatsApp/hours.
- **`robots.txt`, `sitemap.xml`, `.htaccess`** — Fixes the missing SEO files identified in the PHP backup and maps `301` redirects from old `.php` URLs.

## Assets Used
- Real brand logo: `assets/img/logo.jpg` (placed on pure `#FFFFFF` surface).
- Extracted clean, non-watermarked archive photos from the PHP backup (`download_praveshpaper_1797932825_54844.tar.gz`), excluding `shutterstock_*` and dated clipart (`contact.jpg`, jagged cutouts):
  - `hero-container-ship.jpg` & `hero-kraft-reels.jpg` (bottom baked-in banner cleanly cropped off)
  - `warehouse-jumbo-reels.jpg` (`images/about.JPG`)
  - `white-paper-rolls.jpg` (`images/quality.jpg`)
  - `assets/img/grades/*.jpg` (all 27 original `upload/2/*.jpg` mapped 1-to-1 + `Poly-paper.jpg` used as representative visual for `Chapati Wrapper Paper`).

> **Note:** Delete `_php_ref/` before deploying publicly to cPanel/hosting. Keep it only while migrating legacy copy.

## Pending Owner Confirmations Before Live Launch
Owner Requirements Form: https://forms.gle/PvmDDwaiJAzhPUAh6  
Tracker Sheet: https://docs.google.com/spreadsheets/d/1SQNn1YgXC8uA_HnZaPOIp_xoRPmV_VQOPOjtXFihBtY/edit

Update **`window.PP_CONFIG`** in `assets/js/site.js` once confirmed:
1. Primary sales phone & WhatsApp Business number (`salesPhone`, `whatsappNumber`).
2. Official operating hours (`businessHours`).
3. Form backend / alert email endpoint (`alertEndpoint` — e.g., Formspree, PHP mailer, or Google Apps Script webhook).
4. Exact GSM range & Reel/Sheet status per grade inside `window.PP_GRADES` in `assets/js/site.js`.
5. Storage capacity (`sq. ft.`), real photos/videos of Mundra & Libaspur hubs, and whether street addresses should be public.
6. Confirm About/Vision/Mission copy, GST display in footer, optional extra grades, active certs (FSC/PEFC/ISO), and real testimonials.
7. Hosting/DNS access & `paperimporterdelhi.com` `301` decision.
