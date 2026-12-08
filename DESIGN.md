---
name: Function
description: "What's the function tonight? The plan, spelled out on a felt letterboard."
colors:
  felt-day: "#dcdcd8"
  felt-night: "#1c1b1a"
  letter-day: "#141414"
  letter-night: "#f2f0ea"
  dim-day: "#57554f"
  dim-night: "#9d9991"
  print-day: "#34332f"
  print-night: "#cfccc4"
  chill-gold-day: "#7a5000"
  chill-gold-night: "#f0bd3a"
  hype-red-day: "#b3221b"
  hype-red-night: "#ff5d4a"
  on-accent-day: "#f6f5f1"
  on-accent-night: "#1c1b1a"
  oak: "#8a5c33"
  oak-edge: "#6b4524"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "0.07em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.07em"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "0.12em"
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  none: "0px"
  block: "3px"
spacing:
  frame: "8px"
  gutter: "20px"
  row-gap: "6px"
  label-gap: "8px"
  section: "18px"
  line-gap: "26px"
components:
  button-block:
    backgroundColor: "{colors.chill-gold-day}"
    textColor: "{colors.on-accent-day}"
    typography: "{typography.title}"
    rounded: "{rounded.block}"
    padding: "10px 16px"
    height: "4rem"
    width: "100%"
  letter-choice:
    textColor: "{colors.dim-day}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "0 8px"
    height: "3rem"
  letter-choice-chosen:
    textColor: "{colors.chill-gold-day}"
  row-label:
    textColor: "{colors.dim-day}"
    typography: "{typography.label}"
    width: "4rem"
  checkbox:
    textColor: "{colors.dim-day}"
    height: "3rem"
  checkbox-checked:
    textColor: "{colors.chill-gold-day}"
  text-action:
    textColor: "{colors.dim-day}"
    typography: "{typography.small}"
    padding: "0 6px"
    height: "44px"
  text-action-pressed:
    textColor: "{colors.chill-gold-day}"
  toast:
    backgroundColor: "{colors.felt-day}"
    textColor: "{colors.chill-gold-day}"
    rounded: "0"
    padding: "8px 16px"
---

# Design System: Function

## Overview

**Creative North Star: "The Felt Letterboard"**

The whole app is one ribbed felt board inside an oak frame, the kind people post "TONIGHT: ..." on. Everything that matters is spelled out in pushed-in plastic letters: the wordmark, the question, every setting, the plan. Small print is the only thing that is not a letter piece. There is one screen, one column, and nothing floats above the board except the saved sheet, which is a second piece of the same felt in the same oak.

Day follows the light scheme (pale grey felt, black letters); night follows the dark scheme (black felt, white letters). The vibe setting changes only the accent letters: chill is gold, hype is red and sets the spelled-out letters (plan header and titles) crooked, up to 5 degrees each way. The world replaced an earlier gradient, glow and glass look, which the user rejected along with cards; none of that survives.

Density is low and vertical: hanging row labels on the left, letters to the right, generous gaps between plan lines. Motion is physical and small: letters drop into their grooves, the board takes a knock when the plan is complete.

**Key Characteristics:**
- Ribbed felt surface drawn with SVG noise and a 7px rib, never a gradient.
- Barlow Condensed caps as letter pieces, letter-spaced, with a tiny cast shadow.
- One accent letter colour per vibe and scheme; colour appears nowhere else except the one solid block.
- Hanging row labels and plain lines instead of cards, boxes or chips.
- Square plastic corners.
- Letters pressed in left to right as the signature motion.

## Colors

A near-monochrome felt-and-letter palette with one accent letter colour that swaps by vibe and by scheme.

### Primary
- **Chill Gold** (day `chill-gold-day`, night `chill-gold-night`): the default accent letters: the chosen setting, its dash piece, the plan line labels (FIRST, FOOD, FINISH), the SET in the win header, pressed actions, the saved count, focus outlines, and the fill of the one solid block. The day value is deepened so it reads on pale felt.

### Secondary
- **Hype Red** (day `hype-red-day`, night `hype-red-night`): replaces Chill Gold in every accent role when the vibe is hype. It is a swap, never a second accent alongside gold.

### Neutral
- **Pale Felt / Black Felt** (`felt-day`, `felt-night`): the board surface everywhere, under the grain and rib textures. Also the saved sheet.
- **Letter Black / Letter White** (`letter-day`, `letter-night`): letter pieces at full strength: wordmark, plan titles, hover state of dim letters.
- **Unchosen Letter** (`dim-day`, `dim-night`): unchosen choices, row labels, meta lines, idle actions, footer.
- **Small Print** (`print-day`, `print-night`): descriptions, tips, notices, empty states.
- **On Accent** (`on-accent-day`, `on-accent-night`): letters and tick on the solid block.
- **Oak** (`oak`) with **Oak Edge** (`oak-edge`): the fixed frame around the viewport and the saved sheet's frame; Oak is also the theme-color, so the browser chrome reads as the top rail of the frame.

### Named Rules
**The Accent Letter Rule.** Colour appears only as accent letters (and their dash piece or tick) or as the one solid block. Nothing else is tinted.

**The One Accent Rule.** Exactly one accent is live at a time: gold for chill, red for hype, each with its own day and night value. Never show both.

**The No Gradient Rule.** No gradients, glow or glass anywhere: not on surfaces, buttons, text or the backdrop. Texture comes from the drawn felt only.

## Typography

**Display Font:** Barlow Condensed 500/600 (with Arial Narrow, sans-serif), self-hosted, OFL
**Body Font:** Atkinson Hyperlegible 400/700 (with system-ui, sans-serif), self-hosted, OFL

**Character:** Barlow Condensed in uppercase with open tracking is the plastic letter set; Atkinson Hyperlegible is the legible small print a person would pencil underneath.

### Hierarchy
- **Display** (600, 2.25rem, line-height 1, 0.14em): the FUNCTION wordmark.
- **Headline** (600, 2rem to 2.125rem, 1.05 to 1.08): plan header ("The function is set") and each plan line title; the saved sheet heading.
- **Title** (500 to 600, 1.375rem to 1.625rem): the board's question (500), setting choices, the solid block, Run it back, saved items.
- **Label** (600, 1rem to 1.0625rem, 0.12em, uppercase): hanging row labels and plan line labels.
- **Body** (Atkinson 400, 1rem, 1.5): descriptions, tips, notices; descriptions cap at 34em.
- **Small** (Atkinson 700, 0.875rem): meta lines and the Swap / Save / Never again actions; footer at 0.8125rem.

### Named Rules
**The Letter Piece Rule.** Anything that is a word on the board (labels, choices, headings, buttons, toasts) is Barlow Condensed, uppercase, tracked at least 0.07em, with the small letter shadow. Running sentences are Atkinson, never letter pieces.

## Layout

A single column board, max 560px, centred, with 20px side gutters and the oak frame (8px, grown to the safe-area insets top and bottom) fixed over the viewport edge. Setting rows and plan lines share one grid: a 4rem hanging label column, an 8px gap, then the content. Setting rows sit 6px apart; plan lines 26px apart; major blocks about 18px apart; the plan actions 30px below the last line. Below a 19rem container width the label column collapses and labels sit above their letters. When a plan is up, the settings fold to one summary line of letters with a Change action, so the plan leads.

## Elevation & Depth

The board is flat. Depth is physical and tiny: letters cast a 1px shadow onto the felt, the oak frame has an inset edge and a short inset shade where it overhangs the felt, and the solid block sits slightly proud with a soft 2px drop. The saved sheet slides up from the bottom over a dark scrim.

### Shadow Vocabulary
- **Letter cast** (`text-shadow: 0 1px 1px rgba(0,0,0,.22)` day, `rgba(0,0,0,.7)` night): every letter piece except letters on the solid block.
- **Frame overhang** (`box-shadow: inset 0 0 0 1px oak-edge, inset 0 3px 5px -1px rgba(0,0,0,.35)`): the viewport frame only.
- **Block lift** (`box-shadow: 0 2px 3px rgba(0,0,0,.3)`): the solid block only.

### Named Rules
**The Felt Is The Floor Rule.** No surface is raised above the felt except the one solid block and the saved sheet. No floating panels, no layered cards.

## Shapes

Square plastic. Corners are 0 everywhere except the solid block (3px). No borders around content; the only strokes are the oak frame, the 3px dash piece under a chosen letter, and the faint 1px rule between saved items.

## Components

### The Solid Block
The only solid shape on the board: full width, accent fill, on-accent letters, 4rem tall, 3px corners, block lift. Used for "Find the function" and "Send to the group chat". Press scales to 0.97; busy state drops to 0.55 opacity. While settings are reopened over a plan, Send steps back to plain letters and the roll action leads.

### Setting Rows
A hanging row label (NIGHT, WHO, VIBE, SPEND, HUZZ) then the choices as letters, each at least 3rem square for touch. Unchosen letters are dim; hover (fine pointers only) brings them to full letter colour. Chosen letters turn accent and a 3px accent dash piece scales in under them (0.18s). Press scales to 0.96. Focus is a 3px accent outline.

### Checkbox
Huzz is a real checkbox set as letters, the same as a setting choice: dim letters when off, accent letters with the 3px dash piece when on. No box is drawn.

### Plan Lines
Three hanging lines, no containers: accent label (FIRST, FOOD, FINISH), the title in headline letters, then small print (meta, description, tip with an accent bold lead), then plain text actions. A line that cannot change shakes horizontally (0.32s) with the reason in the toast.

### Text Actions
Swap / Save / Never again, Close, Bring them back: small bold text with an optional plain stroke icon, 44px tall, no box. Idle is dim; pressed or saved state turns accent and fills the icon.

### Saved Sheet
A bottom sheet of the same felt with an oak frame on three sides and square corners, sliding up with the drawer curve (0.32s in, 0.2s out) over a `rgba(10,8,6,.6)` scrim. Saved items are rows of letters with small print beneath, separated by a faint rule.

### Toast
A ledge of felt across the bottom of the frame (full width inside the frame, felt texture, 4px oak top edge, radius 0) carrying one line of accent letters. It slides up from the frame edge (0.24s ease-out) and waits while hovered or while the app is in the background.

### Spelling Motion
Each letter is its own piece. On a roll, every line is laid out at once and the letters are pressed in left to right: from `translateY(-5px) scale(1.06)` and opacity 0, 0.22s ease-out, staggered per letter by up to 18ms (shortened so a line spells in about 420ms), each line starting 340ms after the last. Small print fades in (0.24s) after its title lands, with a 10ms vibration per line. The win: the header is respelled "The function is set" with SET in accent, the board knocks down 1.5px (0.16s), and the phone vibrates (14, 60, 28ms). In the hype vibe every letter piece carries a fixed per-letter tilt between -3.5 and 4 degrees. Under reduced motion letters are simply there and only colour and opacity fade (0.15s).

## Do's and Don'ts

### Do:
- **Do** build every new control as letters on the board: a hanging label plus letter choices, or a plain text action.
- **Do** mark state with accent letters and a dash piece or tick, never with a filled chip.
- **Do** keep the felt texture as the SVG fractal-noise grain plus the 7px rib pattern via data URIs.
- **Do** give every touch target at least 44px (letter choices 3rem).
- **Do** swap the accent by vibe and by scheme together: chill gold or hype red, each with its own day and night value.
- **Do** keep reduced motion to instant letters with colour and opacity fades only.

### Don't:
- **Don't** use gradients, glow or glass anywhere.
- **Don't** wrap content in boxes or cards; plan lines and settings hang on the felt.
- **Don't** add a second solid block or colour any surface; colour lives only in accent letters and the one solid block.
- **Don't** round corners beyond 3px.
- **Don't** set running sentences in Barlow Condensed caps, or words on the board in Atkinson.
