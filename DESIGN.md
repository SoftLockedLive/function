---
name: Function
description: "What's the function tonight? A full night plan in one tap."
colors:
  chill-night: "#0b1026"
  chill-teal: "#5eead4"
  chill-periwinkle: "#8b9cff"
  chill-blue: "#3b82f6"
  chill-on-accent: "#06121f"
  chill-muted: "#aab3d6"
  hype-night: "#17040f"
  hype-gold: "#ffc02e"
  hype-pink: "#ff3d8b"
  hype-orange: "#ff6a00"
  hype-on-accent: "#1d0410"
  hype-muted: "#e3b3c8"
  ink: "#f2f5ff"
  glass: "rgba(255, 255, 255, .07)"
  glass-raised: "rgba(255, 255, 255, .12)"
  glass-line: "rgba(255, 255, 255, .14)"
typography:
  display:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-.03em"
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-.02em"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: ".09em"
rounded:
  sm: "12px"
  md: "14px"
  lg: "16px"
  card: "20px"
  sheet: "24px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "22px"
components:
  button-go:
    textColor: "{colors.chill-on-accent}"
    rounded: "{rounded.lg}"
    height: "64px"
    typography: "{typography.headline}"
  segment-option:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "48px"
  plan-card:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px 16px 12px"
  button-ghost:
    backgroundColor: "{colors.glass-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: "52px"
  chip-badge:
    textColor: "{colors.chill-muted}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
---

<!-- DRAFT from a code scan of site/style.css and index.html. The North Star name and the colour names are suggestions, not yet confirmed by the owner. -->

# Design System: Function

## Overview

**Creative North Star: "Two Nights, One Room"** (draft; other options: "Group Chat Neon", "The Party Switch")

Function deliberately looks like a party. It has one layout and two moods, and the `<html data-vibe>` switch swaps them. **Chill** is a deep navy night with teal, periwinkle and blue light. **Hype** is a near-black wine night with gold, hot pink and orange. Whichever mood is on, it tints the whole page: the blurred light blobs drifting behind everything, the gradient on the selected controls, the big "Find the function" button and the phone's browser theme colour. The owner chose this loud look on purpose. It is NOT the SoftLocked brand palette.

The page is one narrow phone column (max 540 px). It has big chunky choice tiles, frosted-glass cards over the glow, and heavy uppercase Figtree headings. The plan "lands" like a slot machine: titles flicker and blur, then each card pops in with a short overshoot and a 12 ms buzz.

**Key Characteristics:**
- Two complete colour moods on one set of variables; switching the vibe repaints the whole page.
- Coloured glow is the atmosphere: the drifting blurred blobs plus a glow under the main button. These are intentional, not decoration added by default.
- Frosted glass surfaces (white at 7–12% over the glow, 14 px backdrop blur).
- Thumb-sized, rounded, chunky controls.
- Uppercase, tightly tracked display type; casual sentence-case body copy.

## Colors

The palette is a pair of neon night moods. Each has a dark ground, three accent lights that always appear together as gradients, and a dark "on-accent" ink.

### Primary
- **Chill: Electric Teal** (#5eead4): the first stop of every accent gradient, step labels ("DO / EAT / END"), tip labels, the Boise badge and the saved-count pill.
- **Chill: Periwinkle Glow** (#8b9cff): the second gradient stop, the largest glow blob, the main button's glow and the pressed "saved" state.
- **Chill: Signal Blue** (#3b82f6): the third stop on the main button, and the lower glow blob.

### Secondary (the Hype mood, the same roles)
- **Hype: Party Gold** (#ffc02e): takes Electric Teal's role.
- **Hype: Hot Pink** (#ff3d8b): takes Periwinkle Glow's role.
- **Hype: Blaze Orange** (#ff6a00): takes Signal Blue's role.

### Neutral
- **Chill Night** (#0b1026) / **Hype Night** (#17040f): the page background. The background fades between them over 0.5 s.
- **Moon White ink** (#f2f5ff): all main text, and the focus outline colour.
- **Chill muted** (#aab3d6) / **Hype muted** (#e3b3c8): secondary text, legends and descriptions.
- **Glass** (white at 7%), **Glass Raised** (white at 12%), **Glass Line** (white at 14%): surfaces, the switch track and 1 px borders.
- **On-accent** (#06121f chill / #1d0410 hype): text on gradient fills.

### Named Rules
**The Mood Rule.** Every accent use reads `--a1/--a2/--a3`. No component may hard-code a chill or hype hue, or the vibe switch stops repainting it.

**The Three-Light Rule.** An accent fill is always the `135deg` gradient `--a1 → --a2` (the main button adds `--a3`), never a flat accent fill. Since 2026-12-07 the gradient fill is reserved for the one main button on screen ("Find the function" on the settings screen, "Send to the group chat" on the plan screen), the logo tile and the "set" check. Selected choices, the huzz track, the saved state and the count pill use solid Moon White instead.

## Typography

**Display Font:** Figtree 700 (self-hosted variable font, weights 400–700), falling back to system-ui
**Body Font:** Figtree 400

**Character:** A single friendly geometric sans. The loudness comes from weight, uppercase and tight tracking, not from a second typeface.

### Hierarchy
- **Display** (700, 30 px, line-height 1, -0.03em, UPPERCASE): the "FUNCTION" wordmark and the sheet titles (22 px).
- **Headline** (700, 22 px, 1.15, -0.02em): plan card titles; long names wrap anywhere. The main button uses 21 px uppercase.
- **Body** (400, 16 px, 1.45): descriptions in the muted colour.
- **Label** (700, 12 px, +0.09em, UPPERCASE): fieldset legends, step names and the "tip" label.

### Named Rules
**The Shout Rule.** Uppercase belongs to display, labels and the main button. Idea titles and descriptions stay in sentence case so they read like a friend talking.

## Layout

One centred column, `max-width: 540px`, padded 16 px at the sides and respecting safe areas at the top and bottom. The controls stack in a 14 px gap grid. Each choice group is an equal-width segmented grid (2, 3 or 4 columns, 6 px gaps). The plan is a three-card list with 12 px gaps. The Saved list is a bottom sheet (`<dialog>`, max 82dvh). Toasts are pill-shaped and sit at the bottom centre.

## Elevation & Depth

Depth comes from light, not from shadows. Three huge blurred colour blobs (70vmax, 90 px blur, 16–42% opacity) drift slowly behind the page: 18–28 s per cycle in chill, 9 s in hype. The cards are frosted glass over them. The only real shadow is the coloured glow under the main button.

### Shadow Vocabulary
- **Go glow** (`box-shadow: 0 10px 34px -10px var(--a2)`): under the "Find the function" button. In hype it pulses out to `0 10px 48px -6px` every 1.4 s.
- **Ambient blobs** (`filter: blur(90px)` on `--a1/--a2/--a3` discs): the page atmosphere.

### Named Rules
**The Intentional Glow Rule.** The coloured glow (blobs and the button glow) is the brand's party light. The owner asked for a loud party look. Keep it, tie it to the mood variables, and don't add glows anywhere else.

## Shapes

Soft, chunky rounding throughout: 12 px (card buttons, tips), 14 px (choices, switch, notices), 16 px (the logo tile, ghost buttons), 18 px (the main button), 20 px (plan cards), 24 px (top corners of the sheet), pills for badges, counts and toasts. Borders are 1 px Glass Line. The logo is an `f(x)` tile turned -6°.

## Components

### Buttons
- **Find the function (primary):** a 64 px tall full-width three-stop gradient with uppercase 21 px text and the go glow. Pressing it scales to 0.97. When disabled it is desaturated and dimmed. In hype it pulses.
- **Ghost:** Glass Raised fill with a 1 px line, 52 px tall ("Send to the group chat"), or a 40 px small version ("Close", "Bring them back").
- **Card actions:** transparent, 1 px line, 44 px tall, sharing a row equally. When pressed they turn solid `--a2`.
- **Focus:** a 3 px Moon White outline, offset 2 px, on every interactive element.

### Segmented choices
- **Style:** hidden radio inputs over 48 px Glass tiles with 14 px corners and bold centred labels.
- **Selected:** solid Moon White with night-coloured text (changed 2026-12-07 so the gradient belongs to the one main button). Pressing scales to 0.97.

### Huzz switch
A 60 px Glass row: a bold title and a small muted subtitle, with a 54×32 track on the right. When on, the track takes the accent gradient and the knob slides 22 px and turns on-accent.

### Plan cards
Frosted Glass at 20 px radius with a 14 px blur. Each card has a step label, an optional Boise badge (Electric Teal outline), a 22 px title, a muted description, an optional tip box (Glass Raised, 12 px radius) and an action row.

### Slot-machine reveal (signature)
While a plan spins, the titles flicker at 55% opacity with a 0.6 px blur. Then each card "lands" in turn: `scale(.94)` springs to rest with `cubic-bezier(.2, 1.6, .4, 1)` over 0.35 s, plus a 12 ms vibration. The overshoot is deliberate; it is the jackpot moment.

### Plan screen (2026-12-07)
Rolling a plan folds the settings into one summary row ("4 people · Chill · Cheap" + Change) so only the plan is on screen. The heading reads "Finding the function" while the cards spin, then flips to "The function is set" with a popped gradient check and a [14, 60, 28] vibration: the peak moment. Below the cards, "Send to the group chat" is the gradient main button and "Run it back" a ghost button with a spinner while it rolls. Swapping when only one idea fits shakes the card and says why.

### Saved sheet
A bottom `<dialog>` tinted 88% background and 12% white, with a 60% black backdrop. The rows are Glass list items, and a "hidden ideas" footer row offers "Bring them back".

## Do's and Don'ts

### Do:
- **Do** take every accent from `--a1/--a2/--a3` so chill/hype repaints it.
- **Do** keep controls thumb-sized: at least 44 px for actions, 48 px for choices, 64 px for the main button.
- **Do** keep the slot-machine overshoot on the card landing, and keep `prefers-reduced-motion` turning every animation off.
- **Do** keep the update to the `theme-color` meta tag when the vibe changes, so the phone's chrome matches.

### Don't:
- **Don't** bring in the SoftLocked cyan/magenta palette or its glitch styling; Function has its own identity.
- **Don't** spread glow beyond the background blobs and the main button.
- **Don't** add a second typeface; loudness comes from weight and case.
- **Don't** use flat accent fills where the gradient is the convention (except the pressed "saved" state).
