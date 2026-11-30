# Sri Deepam Brass Works: kuthuvilakku store (demo)

A static storefront for a brass kuthuvilakku manufacturer that sells both retail and wholesale. It needs no build step and no backend. Open `index.html` to use it.

## Design
Dusk theme: the page is a pooja room at lamp-lighting hour, and brass and flame are the only light.

- **Light the lamp**: the hero is a kuthuvilakku with five wicks. Tap each face (earth, water, fire, air, sky) to light it.
- **Two doors**: "வீட்டுக்கு / For home" shows retail prices. "கடைக்கு / For shops" shows wholesale slab rates.
- **By occasion**: housewarming, wedding seer, Karthigai Deepam, daily pooja, temple donation, gift.
- **The shelf**: each product is drawn in an arched niche, with a brass weight tag hanging below it (sizes, grams, price).
- **True-scale sizes**: the product popup draws the lamp at its real height against an inch ruler.
- **Wholesale priced by weight**: a calculator gives total kg, slab, price per piece and effective rate per kg, then sends the enquiry on WhatsApp.
- **Order list** (saved in the browser) shows the total weight and how many more pieces reach the next slab. Checkout goes to WhatsApp.
- Kolam dot dividers, a five-step foundry section, a care FAQ, and a mobile layout.

## Make it yours
In `app.js`: `WA_NUMBER`, `PRODUCTS` (names, sizes, prices, grams), `OCCASIONS`, `SLABS`, `FREE_SHIP_ABOVE`, `SHIP_FEE`.
In `index.html`: workshop address and GSTIN.

The product pictures are drawn SVG placeholders. Swap in real photos when you have them.
