# Function

Hangout idea generator at https://function.softlockedlive.com. Pick the group size, chill
or hype, a budget, and whether huzz is there; it builds a three-part plan (something to do,
food, a way to end the night). There is also a double date mode.

It is a static site with no backend. Saved and hidden ideas stay in each phone's browser.

## Files

- `site/ideas.js`: every idea. The comment at the top explains the row format.
- `site/app.js`: picking, the reveal animation, saving, sharing.
- `site/style.css`: the look, a felt letterboard. Day/night follow the phone's light/dark setting; chill and hype only change the accent letters. Fonts (Barlow Condensed, Atkinson Hyperlegible) are self-hosted in `site/fonts`, OFL licence alongside.
- `site/sw.js` + `site/manifest.json`: make it installable and usable with no signal.
- `scripts/check.mjs`: checks ideas.js (duplicate ids, bad rows, settings with no ideas).
- `scripts/deploy.sh`: runs the check, then publishes `site/` to Atlas.

## Adding an idea

Add a row to the right list in `site/ideas.js` with a new id (never reuse or change an id:
shared links and saved lists point at them), then run `./scripts/deploy.sh`.

Phones that have the app installed show the new version the second time they open it.

## Rollback

    ssh atlas 'cd /srv/www && mv function.softlockedlive.com .function-bad && mv .function-previous function.softlockedlive.com'

## Icons

`site/icon.svg` (and `scripts/icon-maskable.svg` for the maskable one) render to the PNGs with `./scripts/icons.sh` (Inkscape).

## Link preview image

`site/og-image.png` (1200x630) is rendered from `scripts/og-image.html` by `node scripts/og-image.mjs`. Re-run it after changing that page.
