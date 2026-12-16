# Kumda Kahve Cafe — QR Menu (Demo)

Mobile-first QR menu website for **Kumda Kahve Cafe**, Lefkoşa.
Vanilla HTML/CSS/JS — no build step. Open `index.html` or host the folder as-is
(GitHub Pages / Cloudflare Pages, root = this folder).

## ⚠️ Demo status
- Café name, address, phone, hours (08:00–00:30 daily), rating and social links
  come from public Google Maps data checked 2026-12-16.
- **All prices are SAMPLE prices.** No verified prices were found anywhere.
  The site shows a "Demo menu — prices to be confirmed" note in TR/EN/AR
  until you turn it off (see below).

## Editing — one file: `config.js`
Everything editable lives in **`config.js`**:

| Want to change | Edit |
|---|---|
| A price | The item's `price:` number |
| Add/remove an item | Copy/delete one `{ ... }` block in `items` |
| Phone / WhatsApp | `phoneDisplay`, `phoneHref`, `whatsappNumber` |
| Instagram / Facebook | `instagram`, `facebook` |
| Hours | `openHour`, `closeHour`, `closeMinute` |
| Hide the demo note | `demoNote: false` (after real prices are in) |

Menu item names/descriptions are in Turkish, English and Arabic
(`tr` / `en` / `ar` + `dtr` / `den` / `dar`).

## QR code
`qr.png` points to:
`https://fadimansoursaleh-hub.github.io/kumda-kahve-menu/`

**If the final URL is different, regenerate the QR code** for the real URL
before printing it for tables.

## Features
- TR / EN / AR language toggle (saved on the visitor's phone, RTL for Arabic)
- Dark mode toggle (follows phone setting first visit)
- Live "Open now / Closed" status from the café's hours (handles past-midnight closing)
- Sticky category chips: Sand Coffee · Flavored Coffees · Tea & Cold ·
  Breakfast · Light Meals · Desserts
- Call, WhatsApp and Google Maps directions buttons
- No tracking, no cookies, no external images — loads fast on any phone
