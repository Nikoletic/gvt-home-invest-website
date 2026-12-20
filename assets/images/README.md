# Image assets

Drop your real photos into this folder using the **exact filenames** below.
The site is wired to look for these files automatically — as soon as a file
with a matching name appears here, it replaces the on-page placeholder. No
HTML editing required.

| Filename                     | Used for                                      | Status |
|-------------------------------|------------------------------------------------|------------------|
| `hero-1.jpg`                 | Homepage hero (single static image, no slideshow) | ✅ filled (render 14, aerial dusk) |
| `investor-1.jpg`             | Investor section image (single image)          | ✅ filled (render 09) |
| `project-1.jpg`               | Project section image                          | ✅ filled (render 07) |
| `aerial-1.jpg`                 | Full-width aerial/building photo below the Project section | ✅ filled (render 13, aerial day) |
| `floorplan-1.png`             | Model House section — ground floor + upper floor drawing | ✅ filled (cleaned up: removed the "terasa..." note and the SPRAT/PRIZEMLJE area labels from the original scan) |
| `gallery-1.jpg` … `gallery-10.jpg` | Gallery section (10 photos, day shots first then dusk/night) | ✅ filled (renders 05, 07, 09, 13, 23 = day; 06, 08, 10, 14, 24 = dusk, in that order) |
| `location-1.jpg`, `location-2.jpg` | Small gallery in the Location section     | ✅ filled (renders 10, 24) |
| `location-3.jpg`, `location-4.jpg` | Small gallery in the Location section     | ⬜ empty — good spot for real neighborhood/amenity photos |

Any file that's empty is fine to leave out — that spot will keep showing a
dashed placeholder box with the expected filename until you add it.

The News and Offer sections were removed from the site. The two floor-plan
PDFs from `materials/` (`OSNOVA TIPSKA jedne kuce.pdf` for the detached
house, `Osnova tipska dvojne kuce.pdf` for the duplex) still aren't wired
into the site — let me know if you'd like them linked somewhere (e.g. as a
download from the Model House section).

## Company logo

`logo.png` is the GVT Home Invest logo with the background removed (made
transparent from the flat dark background of the original upload), cropped
tight, and wired into both the header and footer. To swap in a different
version later, just replace `assets/images/logo.png` — no HTML changes
needed.

## Map

The Location section embeds a real, live Google Maps iframe (centered on
Žička street, 43°37'32.9"N 20°52'57.2"E) with 6 custom numbered pins drawn
on top: the house (gold, highlighted) plus the town center, the start of
Šetalište Promenada, Zelena pijaca, Miraval Residences, and Vinarija Grabak.
The 5 points of interest are approximate (geocoded from public sources),
positioned using the same map projection Google uses so they line up with
the map's *initial* view — if a visitor pans or zooms the map, the overlay
pins will no longer track the new view (a known trade-off of overlaying
markers on a plain iframe embed without the paid Google Maps JavaScript
API). No API key is required for the current setup. To move a pin, edit its
`data-lat`/`data-lon` in the `#gmapWrap` block in `index.html`; to change
the map's center or default zoom, edit `data-center-lat` /
`data-center-lon` / `data-zoom` there and the matching `z=` value in the
iframe's `src`. Labels live in the `location.poi.*` keys in `js/i18n.js`.

## Contact form

The contact form submits via a plain `mailto:` action (no backend, no
account needed) — clicking "Send message" opens the visitor's own email
app with the message pre-filled, addressed to gvinvestbg@gmail.com. This
works everywhere with zero setup, but depends on the visitor having an
email client configured, and some browsers handle `mailto:` form
submissions inconsistently. If you'd prefer messages to submit silently
in the background (no email client popup), that needs a form backend
service (e.g. Formspree, Netlify Forms) — let me know if you want that
wired in instead, and whether you already have a hosting provider picked.
