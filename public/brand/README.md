# MB AI Group brand

The public version of this sheet is the `/brand` page.

- **Mark:** `mbai-mark-ink.svg` on light colours, `mbai-mark.svg` on dark ones. One line draws the M and the B. Ink or white only; no box, gradient or shadow. App icons are the one exception: ink mark on a Sun tile.
- **Colours:** Ink #0F201C (text, buttons), Nile #0B6B5E (links, founder block), Sun #FFB71B (banners, contact), Night #131A2B (clips and video), Paper #F5F7F2 (background), line #D6DDD6, muted text #4D5F59.
- **Product colours:** each product owns one (`components/data/products.ts`). When a product is on screen its colour fills the space around it.
- **Type:** Readex Pro Variable for Arabic and Latin. 600 headlines, 500 buttons, 400 text. No letter-spaced capital labels.
- **Imagery:** product posters and real screenshots at full strength. Never invent product screens or usage numbers.
- **Signature:** Raad and Spiky walk along the banner under the slideshow. Click one and it jumps.
- **Motion:** one slideshow, one text banner, one clip reel. All pause, and all stand still under prefers-reduced-motion. No scroll fade-ins.
- **Voice:** say what it does, talk to one person, only claim what is true.

Share image and icons: edit `scripts/brand/assets.html`, then run `python scripts/brand/render.py`.
