# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js App Router, TypeScript, Tailwind CSS, static export (`output: "export"`) for GitHub Pages. Choice was offered (static HTML, Next.js, other); user accepted the Next.js recommendation and named GitHub Pages as the deploy target. No Node server, no Next API routes, no SSR.

## Users

**Primary:** Account executives and operators at baseball stadiums evaluating concession and gameday operations tools during a workday. They need to believe in-seat ordering will raise concession revenue, keep fans in their seats, and can be run with the venue’s own vendors — including at smaller parks, not only flagship MLB buildings.

**Supporting:** Fans who might order from a seat. They illustrate the experience the operator is buying. They are not the homepage’s conversion job.

**Secondary door:** Operators at smaller venues in other sports. Baseball is the proof case; other sports stay imaginable, not the hero.

## Product Purpose

StadiYums enables fans to order stadium food from their seats and have it delivered by the venue’s vendors. The marketing site exists so a stadium operator requests a demo or talks to sales.

Success on this surface: a named venue inquiry lands in HubSpot (venue, role, sport, size, contact).

## Positioning

In-seat delivery fulfilled by the venue’s own vendors — not a generic third-party delivery marketplace. Category neighbors exist (MLB Ballpark app, StadiumDrop, StadiumRunner). We do not claim uniqueness we cannot prove, and we do not copy their default marketing page.

Public line already in use: **More Game. Less Lines.**

## Operating Context

- Operators evaluate from a desk or a concourse walkthrough, then want a working product they can click.
- Live product demo: https://demo.stadiyums.shop/ (fan app + runner queue, Chukchansi Park labeled as a demo venue).
- Demo requests go to HubSpot via a client-side form embed (GitHub Pages has no server).
- Secondary proof action: open the product demo.

## Capabilities and Constraints

Confirmed:

- Seat-to-vendor-to-seat ordering is the product mechanism.
- Marketing deploys as static HTML on GitHub Pages.
- Demo capture is HubSpot (portal ID and form GUID not in hand yet).
- Palette is locked to the live demo tokens (see Brand Commitments).

Undecided / absent:

- HubSpot portal ID, form GUID, optional Meetings URL.
- Custom domain vs `*.github.io/stadiyums-marketing` (`basePath`).
- Legal entity, public contact email, logo file.
- Whether a founder/about block belongs on v1.

## Brand Commitments

- Name spelling: **StadiYums** (capital Y).
- Voice line: **More Game. Less Lines.**
- Palette locked to https://demo.stadiyums.shop/ CSS tokens. Marketing hexes must match the product an AE would demo. Composition and typeface are not pinned here.

  - navy `#0B1D33` — identity, chrome, primary text
  - navy-2 `#132A47` / navy-soft `#1E3A5F` — raised navy surfaces
  - orange `#FD490A` / orange-2 `#FF7440` — primary action
  - green `#307C27` / green-2 `#3F9A33` — grass / success / in-play
  - cream `#F7F5F0` — page ground
  - line `#E4E0D8` — rules
  - ink `#0B1D33` / muted `#6B7280`

  Demo usage: cream sheet, navy masthead, orange for the action that moves an order, green for the field.

## Evidence on Hand

- LinkedIn company and founder posts (Alex Treas, Fresno): partnership ask, “More Game. Less Lines.”
- Live demo at https://demo.stadiyums.shop/ (fan order UI + runner queue). Chukchansi Park is a **demo venue**, not a customer or case study.

Must not fabricate: partner stadiums, customer counts, revenue lifts, delivery SLAs, App Store listings, testimonials, certifications.

May author (labeled synthetic): seat maps, order tickets, vendor runs that demonstrate the mechanism.

May show as real: the product demo itself, labeled as a demo.

## Product Principles

1. Baseball is the proof case; smaller venues and other sports stay imaginable.
2. Operators convert; fans illustrate.
3. The marketing site and the product demo are the same object (shared palette, honest demo link).
4. Claims stay labelable; demonstration material may be authored and marked synthetic.
5. The first viewport must make seat → vendor → seat intelligible and offer Request a demo.

## Accessibility & Inclusion

No product-specific legal standard was named. Default to WCAG 2.2 AA: visible focus, keyboard access, sufficient contrast on navy/cream/orange/green, reduced-motion respected.
