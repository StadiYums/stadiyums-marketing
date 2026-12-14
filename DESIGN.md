---
name: StadiYums
description: App-style marketing site for in-seat stadium ordering.
colors:
  navy: "#0B1D33"
  navy-2: "#132A47"
  navy-soft: "#1E3A5F"
  orange: "#FD490A"
  orange-2: "#FF7440"
  orange-deep: "#B8330A"
  orange-tint: "#FFF0E8"
  green: "#307C27"
  paper: "#FFFFFF"
  surface: "#F5F5F7"
  line: "#E7E8EC"
  line-strong: "#D5D8DF"
  muted: "#4A5568"
  ink: "#0B1D33"
typography:
  display:
    fontFamily: "Figtree, Helvetica Neue, sans-serif"
    fontSize: "clamp(2.75rem, 6.4vw, 5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Figtree, Helvetica Neue, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Figtree, Helvetica Neue, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Figtree, Helvetica Neue, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontWeight: 700
rounded:
  chip: "999px"
  field: "14px"
  card: "28px"
  panel: "40px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.chip}"
  button-dark:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.chip}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.navy}"
    rounded: "{rounded.field}"
    height: "52px"
---

# Design System: StadiYums

## Overview

**Creative North Star: "The concession app, explained"**

The site reads like a consumer food delivery splash page aimed at venue operators: white ground, bold rounded type, one confident orange, and the product shown as real app UI (fan menu, kitchen ticket, runner queue, seat map). The buyer should feel they are looking at modern software their fans would actually use.

Fonts are self-hosted from npm (`@fontsource-variable/*`) through `next/font/local`, so builds never call Google Fonts.

**Key characteristics**
- White pages with soft gray (`surface`) bands; navy only for the promises band, runner UI and footer
- Large rounded cards and pill buttons
- Product UI as the imagery: phone mockup, ticket, queue, interactive seat map
- One orange, used for the main action and the hero panel

## Colors

The brand hexes (navy, orange, green) stay locked to the product demo at demo.stadiyums.shop. Neutral surfaces are app-style whites and grays.

- **Navy** (#0B1D33): all headings and primary text, dark buttons, footer.
- **Orange** (#FD490A): primary button and the hero/demo panels. Text on orange is navy, except display-size headings, which may be white.
- **Orange deep** (#B8330A): orange text on white (links, chips). Plain orange fails contrast at body sizes.
- **Orange tint** (#FFF0E8): icon tiles and venue chips.
- **Muted** (#4A5568): secondary text on white and surface.
- **Green** (#307C27): checkmarks and "printed" or done states only.

## Typography

**Figtree** for everything, with heavy weights (800) and tight tracking for headings. **JetBrains Mono** only for seat codes and ticket text (`108 · G · 12`).

Headings carry their own weight. No eyebrow or kicker labels above them, and no 01 / 02 / 03 step numbers: sequences are joined by arrows.

## Layout

Max width 77.5rem with 20–32px gutters. Sections alternate white and `surface`. Section padding 5–7rem. Grids collapse to one column on phones; step arrows rotate to point down.

## Shapes & Depth

Cards 28px radius, panels 40px, inputs 14px, buttons and chips fully rounded. Soft, low-opacity shadows only on floating UI (phone, cards over the hero panel, map card).

## Components

- **Header:** sticky white bar, wordmark, muted links, gray "Live demo" pill, orange "Get a demo" pill.
- **Venue search bar:** rounded bar in the hero; submits to `/demo/?venue=…`, which prefills the form.
- **Phone mockup:** illustrative fan menu with sample items and prices.
- **Seat map:** authored SVG with a selectable section and an animated runner route (static when reduced motion is on). Labeled as a sample layout.
- **Demo form:** HubSpot Forms API when IDs exist, plus a mailto to the founders; never fakes a sent message.

## Do's and Don'ts

**Do**
- Show the product as UI, and label sample data as illustrative
- Use navy text on orange buttons
- Keep Chukchansi Park labeled as a demo venue

**Don't**
- Partner logos, revenue stats, testimonials or customer counts we can't back up
- Eyebrow labels, sequence numbers, gradient washes, left-border cards, emoji
- Orange body text on white (use orange-deep)
