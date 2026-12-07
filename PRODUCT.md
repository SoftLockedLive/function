# Product

<!-- impeccable:product-schema 1 -->

<!-- DRAFT written without an interview: facts come from the repo (README, site/, scripts/) and the owner's project notes. Lines marked "(inferred — confirm)" were not confirmed by the owner. -->

## Platform

web

## Users

- The owner and their friend group: teenagers in Boise who are deciding what to do tonight (confirmed by the owner 2026-11-24). Ideas are kept teen-friendly on purpose: no alcohol, no 21+ places.
- They use it on a phone, often with the group chat open, as an installed home-screen app.

## Product Purpose

Function settles "what's the function tonight?" in one tap. The user picks a few settings and gets a full three-part plan: something to do, somewhere to eat, and a way to end the night. They can then send it to the group chat. Success means the group stops arguing and goes with the plan (inferred — confirm).

## Positioning

- A complete night plan, not one random idea.
- Built from a hand-picked list of real Boise spots plus at-home ideas. The ideas are not AI-generated and not submitted by friends; the owner chose that.
- It reads the room: double-date mode, and a "huzz" switch ("girls are coming") that changes which ideas appear and adds a tip line.

## Operating Context

- Controls:
  - What kind of night: Hangout or Double date.
  - How many people: 2, 3, 4 or 5+. Double date fixes the group at 4 and hides this and the huzz switch.
  - Vibe: Chill night or Hype night.
  - Budget: Free, Cheap or Bougie.
  - The huzz switch.
- Plan actions: reroll or save each card, and "Send to the group chat". That uses the phone's share sheet, or copies the text when there is none. Share links encode the chosen ideas (for example `#d12.e10.n20`).
- Saved and hidden ideas stay in that phone's browser (`localStorage` keys prefixed `fx.`). There are no accounts and no backend.
- It is an installable PWA that works with no signal. The service worker is stale-while-revalidate, so phones see an update on the second open.
- Seasonal ideas: winter ideas (W) show November to February, summer ideas (S) June to September.

## Capabilities and Constraints

- Static site in `site/`, deployed by `scripts/deploy.sh` to Atlas (`/srv/www/function.softlockedlive.com`). The deploy first runs `scripts/check.mjs`, which catches duplicate ids, bad rows, and settings combinations with no ideas.
- Idea rows live in `site/ideas.js` as `[id, title, desc, people, vibe, cost, flags, tip]`, in three lists: DO, EAT, END. Never change or reuse an id: share links and saved lists depend on them.
- About 170 ideas.
- Terms: "the function" (the night's plan), "huzz", "Chill night" / "Hype night", "Free / Cheap / Bougie", "Saved", "Bring them back" (un-hide).
- No git repo yet.
- Not linked from home.softlockedlive.com.

## Brand Commitments

- Name: **Function**. Tagline: "What's the function tonight?"
- It is deliberately NOT part of the owner's SoftLocked look. It has its own loud party identity; the owner chose that.
- Voice:
  - Short and casual, in a teen register, with dry jokes in the tips (for example "Carry the water. All of it.").
  - No over-explaining. Each reassurance appears in one place only; the "check hours and prices" line lives in the footer.

## Evidence on Hand

- `site/ideas.js`: the real idea list. Boise spots carry the L flag and show a "Boise" badge.
- The Boise spot details come from general knowledge and were not checked on site. The footer tells users to check hours and prices. Do not present them as verified, and do not invent reviews, ratings, or "popular with" claims.
- There are no users, usage stats or testimonials to quote.

## Product Principles

1. One tap to a whole plan. The settings are a few big choices, never a form.
2. Real places over generic filler, with an honest note that they are unverified.
3. Made for the group chat. Every plan should be easy to send and easy to argue about.
4. Safe for teens by default: no alcohol and no 21+ places.

## Accessibility & Inclusion

- Phone-first, with large tap targets (choices are at least 48 px tall, the main button 64 px).
- Clear focus outlines.
- `prefers-reduced-motion` turns off all animation, including the slot-machine reveal.
