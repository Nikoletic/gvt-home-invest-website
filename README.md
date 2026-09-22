# GVT Home Invest — website

A static, no-build-step site (plain HTML/CSS/JS) with an English/Serbian
language switcher, laid out in the style of `insipiration/inspo_website.png`.

## Structure

```
index.html          Page markup (all sections)
css/style.css        All styling
js/i18n.js           English + Serbian text — edit copy here
js/main.js           Language switching, nav, sliders, form behaviour
assets/images/       Drop photos here (see assets/images/README.md)
```

## Adding your content

- **Text**: open `js/i18n.js`. Each line is `"key": "text"` — there's an
  `en` block and a `sr` block with the same set of keys. Edit the values,
  keep the keys as they are.
- **Images**: see `assets/images/README.md` for the exact filenames the
  page expects. Drop a file in with the right name and it appears
  automatically — no HTML/CSS editing needed.
- **Logo / map**: currently placeholders (text logo, empty map box). Send
  me a logo file and/or the property address and I'll wire those in.

## Viewing the site locally

Just open `index.html` in a browser, or serve the folder locally, e.g.:

```
npx serve .
```

## Sections included

Hero, Investor, Project, (aerial photo highlight), News, Location, Offer
(Apartments / Business apartments / Retail / Parking), Contact (team +
form), Footer — matching the flow of the inspiration layout.
