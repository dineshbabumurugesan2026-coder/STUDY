# Sri Deepam Brass Works: kuthuvilakku store (demo)

A static storefront for a brass kuthuvilakku manufacturer that sells both retail and wholesale. It needs no build step and no backend. Open `index.html` to use it.

## Features
- Retail / Wholesale toggle: switches between retail price + MRP and bulk slab rates (MOQ 10)
- Bulk slabs: 1–9 retail, 10–49 15% off, 50+ 25% off, 200+ custom quote (applied on total cart pieces, designs can be mixed)
- Category tiles, filter chips, height filter, sort, search (English + Tamil names)
- Product quick view with sizes, weight, tier pricing, and an "Order on WhatsApp" button
- Cart drawer (saved in localStorage) that shows how many more pieces unlock the next discount; checkout goes to WhatsApp
- Wholesale enquiry form that sends a prefilled WhatsApp message
- Trust strip, how-it's-made, reviews, FAQ, floating WhatsApp button, mobile layout

## Make it yours
In `app.js`:
- `WA_NUMBER`: your WhatsApp number (e.g. `919876543210`)
- `PRODUCTS`: names, sizes, prices, weights
- `SLABS`, `FREE_SHIP_ABOVE`, `SHIP_FEE`

In `index.html`: shop name, address, phone, GSTIN, reviews.

The product pictures are drawn SVG placeholders. Replace them with real photos later.
