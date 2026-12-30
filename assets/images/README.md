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
| `aerial-1.jpg`                 | Full-width aerial/building photo below the Project section | ✅ filled (render 23, street view day) |
| `floorplan-1.png`             | Model House section — ground floor + upper floor drawing | ✅ filled (rendered from `materials/0 - OSNOVA TIPSKE KUCE _A4.pdf`, cropped to the drawing, 1400×2700) |
| `gallery-1.jpg` … `gallery-12.jpg` | Gallery section (12 photos, day shots first then dusk/night) | ✅ filled (renders 13, 05, 07, 09, 23, 025, 026 (Gemini edit, yellow car removed) = day; 14, 06, 08, 10, 24 = dusk, in that order) |
| `location-satellite.jpg`      | Animated satellite view at the top of the Location section | ✅ filled (from `materials/Plac 2 putanja do centra.png`, green plot outline removed — the gold outline is drawn by the page) |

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

## Location (satellite view)

The Location section shows `location-satellite.jpg` with an animated overlay:
the plot outline, the real walking route (OpenStreetMap routing, via the main
road to Zelena pijaca, labelled "900 m · 12 min" as the client asked) and numbered points (Grabak, Miraval Residences,
Zelena pijaca, start of the promenade, Most ljubavi, Hotel Zepter). Everything is
positioned in pixels of the 1600×672 source image (`--x` / `--y` in `index.html`);
the image was georeferenced by fitting all OpenStreetMap streets onto it. The
old Google Maps embed with pin overlays was removed.

## Contact form

The contact form sends through **Web3Forms** (web3forms.com, free plan:
250 messages/month). Messages are delivered to the email address the access
key was created with; the key lives in a hidden `access_key` field in the form
in `index.html` (it is public by design). The visitor's email is used as
reply-to, so you can answer straight from your inbox. A hidden `botcheck`
checkbox filters simple spam bots.

The form was created with "localhost" as its website. When the site goes live,
change that to the real domain in the Web3Forms dashboard; the key stays the same.
