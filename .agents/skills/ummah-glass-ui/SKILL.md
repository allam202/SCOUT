---
name: ummah-glass-ui
description: >-
  Design system and UX implementation guide for the UMMAH Scout Management System,
  derived from the 7 UI kits in /ui (dashboard-v63, lamp-login-v5, liquid-glass-hero,
  glassy-checkout-v2, glassy-footer, hanging-cards, basketball-upload).
  Always use this skill when building or styling any Blade view, Livewire component,
  portal shell, login screen, public landing page, ID card, checkout flow, upload widget,
  or footer for UMMAH Scout in Arabic RTL.
---

# UMMAH Glass UI & UX Design System

A cohesive **Liquid Glass Studio** interface system adapted for **Arabic RTL (`dir="rtl"`)**, combining warm tactile stone/studio backdrops with frosted multi-layer glass surfaces, burgundy-by-default dynamic accent themes, tabular numerals, spring physics motion, and progressive disclosure.

## Core Design Principles

1. **Arabic RTL First (`dir="rtl"`, `lang="ar"`)**:
   - Mirror horizontal layouts (`margin-inline-start`, `inset-inline-start`, flipped arrows/slide directions).
   - Keep `font-variant-numeric: tabular-nums` on counters, timers, invoices, dates, and Scout IDs.
   - Use Arabic UI fonts (`Cairo`, `Tajawal`, `IBM Plex Sans Arabic`) paired with `Inter`, `Instrument Serif` (for editorial emphasis), and `Space Mono` (for IDs/codes).
2. **Atmosphere & Depth**:
   - **Portal Shell (`dashboard-v63`)**: Fixed warm room backdrop (`/assets/ui/background.webp`) + `.room-veil` + collapsible frosted glass rail (`.g-rail`) + `44px`-radius liquid glass main canvas (`.g-panel`) + 12-column `.bento` grid + `.card` / `.kpi` surfaces.
   - **Six Live Accent Palettes** via `document.documentElement.dataset.accent` (persisted per user/browser):
     `burgundy` (default `#9b2343`), `coral` (`#f0694f`), `teal` (`#13a487`), `ocean` (`#2f7cf6`), `amber` (`#e08a1e`), `violet` (`#7c5cf0`).
   - **Motion Sensitivity**: Respect `[data-motion="reduced"]` and `prefers-reduced-motion: reduce` across all animations and spring transitions.
3. **7 Pattern Kits → UMMAH System Mapping**:
   - **`dashboard-v63`** → All 5 Portals & 10 Specialist Workspaces: collapsible rail (`68px` ↔ `244px`) with dock magnification, sliding white indicator `.g-rail-ind`, AI-orb `⌘K` command palette, bento KPIs with `.odo` odometer reels, SVG sparklines, `.rbars` stacked revenue/hours bars, `.donut` & `.ring` gauges, `.heat` activity heatmap, `.board` drag-and-drop Kanban, `.month-grid` + `.timeline` calendar, `.inbox` thread UI, `.layer.sheet` slide-over drawers, `.layer.modal`, `.timer-pill` floating live meeting/session pill, and `.toasts`.
   - **`lamp-login-v5`** → Portal Authentication (`/login`, `/invite/{token}`): dark cozy studio with interactive SVG pleated lamp, draggable pull-chain toggle, 3 light tones (`tungsten`, `ember`, `frost`), Web Audio mechanical switch click, dust motes, and tilted caustic frosted glass card. Includes instant accessible keyboard/reduced-motion toggle.
   - **`liquid-glass-hero`** → Optional Public Intro Website (`M37`, `/`): frosted lens navbar, liquid hero headline with inline glass orb, bulleted trust checks, dark pill CTA, hero glass stat card with animated SVG sparkline, and avatar social-proof chip.
   - **`glassy-footer`** → Public & Portal Footer: liquid glass footer shell with newsletter/inquiry well, 4 link columns, live system status pulse dot, day/evening theme switch, back-to-top spring button, and giant frosted wordmark (`أُمّة` / `UMMAH`).
   - **`hanging-cards`** → Digital Scout Membership Card (`M04`): aluminum ceiling rail, lanyard cord with damped spring sway + cursor breeze deflection, 3D flip front/back card (front: member name, stage, unit, membership ID, role badge; back: magnetic strip, scannable QR code, barcode, guardian/emergency flag summary — strictly no medical/family leaks), 4 card finishes (`obsidian`, `holo`, `cyber`, `titanium`).
   - **`glassy-checkout-v2`** → Parent Payments & Subscriptions (`M28` / `M02`): 3-column glassy checkout with interactive 3D tilting payment/receipt card + skin selector, method tabs (Card / Instant Wallet Hold-to-Pay / Bank Transfer & Manual Proof Upload), itemized multi-child fee allocation summary with live quantity/waiver breakdown, and celebratory receipt confirmation.
   - **`basketball-upload`** → Engaging Document & Material Uploader (`M13` / `M28` / `M33`): interactive court dropzone where dropped/selected files become draggable paper cards with parabolic dot trajectory to shoot into the net (plus standard instant-click & keyboard upload button for accessibility and speed).

## Reference Guides

- [CSS Tokens, Surfaces & Keyframes](./references/tokens-and-css.md)
- [Blade/Alpine Component Recipes & UX Rules](./references/components-and-ux.md)

## Verification Checklist When Designing Any Page

1. Does the root container support `dir="rtl"` and all 6 `[data-accent]` themes?
2. Are disabled features completely hidden from standard users (and guarded server-side)?
3. Do numbers use `tabular-nums`, and are status pills, badges, and empty states styled with `.status` / `.badge` / `.empty` tokens?
4. Do modals, slide-over sheets, and command palette trap focus cleanly and close on `Escape`?
5. Is `npm run build` clean with zero missing CSS/JS assets?
