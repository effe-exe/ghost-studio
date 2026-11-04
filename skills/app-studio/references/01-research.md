# Phase 1 - Research and direction

Goal: three documents that every later agent reads as the single source of truth, plus a
folder of real competitor screenshots for the Figma exploration page.

Create a `studio/` folder in the project. Run the three agents in parallel (briefs in
[agent-briefs.md](agent-briefs.md)), and fetch screenshots yourself while they work.

## 1. Market research → `studio/01-market-research.md`

For each competitor or reference (pick 6-9: the direct competitors the brief names, the
visual benchmark for the chosen direction, one product whose mechanic you will borrow,
and one anti-pattern):

- What it does, in two lines
- 2-4 UX choices to **COPY**
- 1-3 things to **IMPROVE**
- Where to **DIVERGE** entirely

Then a feature synthesis (for each core job: adopt / improve / replace, and why), 5-8
retention patterns that suit the audience, and a positioning one-pager.

The explicit COPY / IMPROVE / DIVERGE verdicts were what the TripUp assessor called the
best artefact in the pack. Make the verdicts land in the design later and point to them.

## 2. Competitor screenshots → `studio/references/<app>/`

App Store web pages are unreliable to scrape. The iTunes Search API returns screenshot
URLs directly:

```bash
node ~/.claude/skills/app-studio/scripts/fetch-screenshots.mjs studio/references airbnb splitwise "tricount" tinder
```

Spot-check two images before using them. Desktop sites can be captured through the
browser tools instead.

## 3. Art direction → `studio/02-design-direction.md`

Anchor it with unslop's five lines, derived from the product, never from trends:

- **Product** - what it does and for whom, one sentence
- **Character** - two or three concrete words (not clean / modern / sleek / minimal / premium)
- **World** - the place or material it belongs to; this tints the neutrals and picks the accent
- **Moments** - one or two places that get rich colour and detail
- **Signature** - one small detail only this product would have

Then a spec precise enough for a designer to build the Figma system and a developer to
write tokens without asking: personality and tone of voice; full palette with exact hex
values, neutral ramp, semantic and feature colours, AA contrast checked; one type family
with a scale (size / line-height / weight / tracking), money in tabular figures; radius,
4pt spacing and elevation scales; a visual spec for every core component and its states;
icon set and stroke; where any 3D or illustrated assets may appear; motion curves,
durations and signature moments; and 8-10 do / don't lines.

The user's no-flashing and no-emoji rules go into the spec as hard constraints.

## 4. UX specification → `studio/03-ux-flows.md`

- Information architecture: tab structure (justify each tab), navigation model (prefer
  tabs plus bottom sheets over deep stacks)
- **The wireflow screens, ≤10**, each with purpose, layout top to bottom, real content,
  states and state changes, actions and where they lead, and a short design-rationale
  annotation that will go on the Figma card
- Tap-count audit against the main incumbent (TripUp: WhatsApp and Splitwise)
- Real-time and notification patterns, and how the prototype will fake them
- Retention and delight hooks
- Edge cases to annotate
- **The exact data and maths** the demo will use, internally consistent, so developers
  can encode it and an assessor can check it

## PM consistency pass

Before the gate, read all three documents yourself:

- Do the numbers add up? Recompute every total, share and balance.
- Do the documents agree? (On TripUp the tab bar was defined two different ways.)
- Does every scenario beat map to a screen?
- Note anything the scenario leaves awkward for the demo (TripUp: the protagonist ended
  at a zero balance, so she never saw the payment screen) and plan how to show it.

**Gate:** give the user a short digest of the direction, the screen list and the key
decisions, and ask them to pick the hi-fi screens.

---

Part of app-studio by Federico Vietti ([@effe-exe](https://github.com/effe-exe)), CC BY 4.0.
Keep this credit in copies and adaptations.
