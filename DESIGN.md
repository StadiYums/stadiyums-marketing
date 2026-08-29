---
name: StadiYums
description: Front-office deal book for in-seat stadium ordering.
colors:
  navy: "#0B1D33"
  navy-2: "#132A47"
  navy-soft: "#1E3A5F"
  orange: "#FD490A"
  orange-2: "#FF7440"
  green: "#307C27"
  green-2: "#3F9A33"
  cream: "#F7F5F0"
  line: "#E4E0D8"
  ink: "#0B1D33"
typography:
  display:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "normal"
  body:
    fontFamily: "Archivo, Helvetica Neue, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.16em"
rounded:
  none: "0px"
spacing:
  sheet: "32px"
  folio: "56px"
  spread: "64px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "16px 20px"
  button-primary-hover:
    backgroundColor: "{colors.orange-2}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
  masthead:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.cream}"
    height: "64px"
  field-plate:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
  input-rule:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "8px 0"
---

# Design System: StadiYums

## Overview

**Creative North Star: "Front-Office Deal Book"**

The marketing site is a sponsorship one-pager opened on a desk: cream stock, navy letterhead, a blaze reply strip, and a green field plate that carries the seating-bowl exhibit. It is print logic on a screen, not a sports-tech landing with a phone mock and three cards.

Personality is operator-facing and specific. Density varies like folios in a bound book — a tight spread, then a quieter prospectus page, then a navy run sheet, then a perforated reply. The product demo at demo.stadiyums.shop is the same object (shared palette); this site does not invent a second brand.

**Key Characteristics:**
- Cream sheet + navy mast, never a night-game hero
- Square corners, hairline rules, dashed perforation
- Orange is the reply action, with navy type on the blaze
- Green is only the field plate / in-play
- Condensed grotesque display (Archivo Narrow)

## Colors

Desk light on printed stock. Full palette, four named roles.

### Primary
- **Letterhead Navy** (#0B1D33): Mast, ink, how-it-works folio, reply intro. Identity chrome.
- **Blaze** (#FD490A): Request-a-demo bars only. Navy type sits on it.
- **Field Green** (#307C27): Exhibit plate and grass. Not a generic success chip.

### Neutral
- **Cover Stock** (#F7F5F0): Page ground.
- **Rule** (#E4E0D8): Folio edges.
- **Raised Navy** (#132A47 / #1E3A5F): Deeper navy surfaces if a plate stacks.
- **Blaze Lift** (#FF7440): Hover on the reply bar.
- **In-play Green** (#3F9A33): Field interior in the bowl diagram.

### Named Rules
**The Plate Rule.** Green is an exhibit, not an accent sprinkle. **The Reply Rule.** Orange owns the ask; it does not tint headings.

Secondary text on cream is navy mixed toward cream (~62%), never gray `#6B7280`.

## Typography

**Display Font:** Archivo Narrow  
**Body Font:** Archivo

Condensed grotesque as deal-memo display; Archivo as the prospectus body. No serif editorial, no Inter, no Geist.

### Hierarchy
- **Display** (600, clamp 2.75–5.25rem, 0.92 / -0.03em): First-viewport offer.
- **Headline** (600, clamp 2–3.25rem): Folio titles.
- **Title** (600, 1.5rem): Subheads inside a folio.
- **Body** (400, 1.125rem / 1.75): Pitch copy, max ~42–48ch.
- **Label** (600, 0.75rem, 0.16em uppercase): Form labels, ticket chrome.

### Named Rules
**The No-Eyebrow Rule.** Headings carry their own weight. Sequence numbers (01 / 02 / 03) appear only when they are the run order.

## Layout

Max width 72rem. First viewport is a two-column spread (offer | field plate) that stacks on small screens, offer first. Later folios split 5/7 or 1/1. Header is a 56–64px navy mast; mobile adds a horizontal section strip. Spacing: more above a heading than below it. Vertical folio padding ~3.5–5rem.

## Elevation & Depth

Flat print. No drop shadows. Depth is stock vs plate vs ink: cream sheet, green plate, navy folio, hairline and dashed rules. The vendor path draws (stroke-dashoffset) as the one authored motion; it is fully visible when reduced-motion is set.

## Shapes

Radius is 0. Reply bars, inputs, and plates are rectangular. Inputs are bottom-ruled, not boxed. The bowl is authored SVG (arcs, diamond, concession block, dashed path, blaze seat).

## Components

- **Masthead:** Navy, cream wordmark, muted links, blaze request button with navy type.
- **Reply bar:** Full-width blaze, label + arrow, navy type.
- **Field plate:** Green, cream diagram, caption on a cream/25 rule.
- **Order ticket:** Cream panel, navy border, dashed stub, labeled synthetic.
- **Run sheet:** Navy folio, orange sequence marks, cream titles.
- **Form:** Ruled fields, blaze submit; HubSpot Forms API when IDs exist; otherwise an honest connect notice.

## Do's and Don'ts

**Do**
- Keep the spread: offer left, exhibit right, at the first viewport
- Label synthetic tickets and the demo venue (Chukchansi is a demo)
- Draw the vendor path; don’t describe it in three icon cards
- Use navy type on blaze for contrast

**Don't**
- Night-game photography, phone mockups, app-store badges
- Partner logos, revenue stats, testimonials
- Gray body text, gradient type, glass, rounded SaaS cards
- Fake “message sent” when HubSpot is not connected
