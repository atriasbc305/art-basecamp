# Basel Around the World

BaseCamp305's student art fair site. Three classroom "gates" (regions of the world), artist profiles, and camera AR: point a phone at a piece and it flips to show its story.

- `index.html`: browse the fair (booths, pieces, artists)
- `ar.html`: camera AR (MindAR image tracking + A-Frame)
- `compile.html`: **staff**, add a photo of each finished piece and build `targets.mind`
- `data.js`: **all content** (rooms, artists, pieces). Edit this.

## Event-day checklist
1. Fill in `data.js` with the real artists, titles and blurbs.
2. Photograph each finished piece straight on. Add the photos to `assets/art/` and set `photo:` for each piece.
3. Open `compile.html` on the live site, add the photos (same order as `data.js`), build, download `targets.mind`, replace it in the repo, and copy the `aspect` values into `data.js`.
4. Print one QR code pointing to the site for the entrance.

`targets.mind` currently holds demo targets made from the placeholder art, for testing.
