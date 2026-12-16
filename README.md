# Kumda Kahve Cafe — QR Menu

Mobile-first QR menu website for **Kumda Kahve Cafe**, Lefkoşa.
Vanilla HTML/CSS/JS — no build step. Open `index.html` or host the folder as-is
(GitHub Pages / Cloudflare Pages, root = this folder).

## Data sources
- Café name, address, phone, hours (08:00–00:30 daily), rating and social links
  come from public Google Maps data checked 2026-12-16.
- **Menu items and prices are transcribed from the café's menu photos**
  (2026-12-16). Where photos conflicted, the expanded/newer list was used
  (flavored Turkish coffee €1.90 list, sand coffee €2.20 list, TL prices for
  frozen/milkshakes/iced/lemonades). Mixed € / ₺ prices are as printed.
  The site shows a small "prices may change" note in all 5 languages.

## Editing — one file: `config.js`
Everything editable lives in **`config.js`**:

| Want to change | Edit |
|---|---|
| A price | The item's `price:` string (e.g. `"€1.90"`, `"195 ₺"`) |
| Add/remove an item | Copy/delete one `{ ... }` block in `items` |
| Phone / WhatsApp | `phoneDisplay`, `phoneHref`, `whatsappNumber` |
| Instagram / Facebook | `instagram`, `facebook` |
| Hours | `openHour`, `closeHour`, `closeMinute` |
| Hide the price note | `priceNote: false` |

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
- Sticky category chips (8): Turkish Coffee on Sand · Flavored Turkish
  Coffee · Hot Coffee · Iced Coffee · Frozen · Milkshakes · Lemonades ·
  Soft Drinks — 87 items total
- Call, WhatsApp and Google Maps directions buttons
- No tracking, no cookies, no external images — loads fast on any phone

## Design v3 + Google Maps (2026-12-16)
- Premium hero with AI-generated illustrative imagery in `images/` (hero.jpg, interior.jpg — atmospheric illustrations, not photos of the actual café; replace with real photos when the owner agrees).
- "Find us" section: embedded Google Map (keyless embed from `lat`/`lng` in config.js), Open in Google Maps, Directions, and Read reviews buttons. Change coordinates in config.js only.

## Features (v4)
- **5 languages:** TR / EN / AR / EL (Greek) / RU — full menu + UI, saved choice,
  browser-language detection, RTL for Arabic.
- **Logo + sticky top bar + floating back-to-top button** (logo emblem) so
  customers at the page bottom return to the top in one tap.
- **Cart + WhatsApp order:** add items with quantity steppers, floating cart
  button with count and totals, cart drawer with editable quantities, then
  name + table number (+ optional note) and "Send order via WhatsApp" opens
  `wa.me/<whatsappNumber>` with the full order prefilled. "Copy order"
  fallback included. Mixed € / ₺ totals are shown separately, never converted.
  Cart persists in the customer's browser (localStorage).
  Note: WhatsApp-enablement of the café number is unconfirmed — verify with
  the owner before relying on orders.

## Features (v5)
- **Menu search:** sticky search box filters all 87 items live, matching names
  in all 5 languages + Turkish originals and category names; clear button and
  a localized "no results" message. Category chips clear the search.
- **Popular badge / filter:** items with `popular: true` in config.js show a
  ★ "Popular / الأكثر طلبًا" badge; the ★ chip at the start of the chip row
  filters to popular items only. Starter set: Medium + Special Roasted,
  Kakule, Ottoman Dibek, Iced Latte, Strawberry Frozen, Lemonade.
- **Hidden owner panel:** open by 5 taps or long-press on the footer logo
  (or the tiny footer dot), or add `?owner` to the URL. Nothing is visible to
  normal customers. Password-protected (see below). The owner can search/filter by category, edit any
  price, mark items unavailable/sold-out temporarily, toggle popular flags,
  and open/close ordering (checkout disabled with a localized message).
  Changes auto-save on that device, are listed as pending changes, and the
  sticky green button sends them to Fadi on WhatsApp to publish for everyone.

### Owner password — Fadi, change this
- **Default demo password: `kumda2026`** — change it before handing over.
- Only its SHA-256 hash is stored (`ownerPasswordHash` in config.js).
  To set a new password, hash it and paste the hash into config.js, e.g.
  on Linux/macOS: `printf 'NEW_PASSWORD' | sha256sum`
- **Forgot password:** there is deliberately no self-reset. The panel tells
  the owner that recovery is verified through Fadi; Fadi resets it by putting
  a new hash in config.js after verifying the owner himself.

### Owner panel limit (important, honest)
This is a static site with no backend. Owner edits are saved in that
device/browser's localStorage only — they do **not** reach other customers'
phones. The panel therefore includes **"Send changes to Fadi"** (WhatsApp
message listing every change; `fadiWhatsApp` in config.js is set to Fadi's WhatsApp
(+90 533 874 65 33), so it opens wa.me with the change list prefilled;
"Copy changes" remains as a fallback) and **"Export config"**
(downloads/copies an overrides snippet). Fadi then applies the changes
permanently in config.js and republishes. A real multi-device owner panel
would need a backend/database.
