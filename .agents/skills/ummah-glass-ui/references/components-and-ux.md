# UMMAH Glass UI — Component & UX Recipes

## 1. Main Shell (`<x-glass.shell>`)

Structure:
- `.room` fixed atmospheric background (`/assets/ui/background.webp` + `.room-veil`)
- `.shell` (`class="shell" :class="{ 'rail-open': railOpen }"`)
  - `.frame` CSS grid (`var(--rail-w) minmax(0, 1fr)`)
    - `<aside class="g-rail">`
      - `.rail-toggle` (`[` shortcut)
      - `.g-rail-pill` containing:
        - `.rail-brand` (UMMAH crest + group name + active season)
        - `.rail-search` with `.g-orb` animated aura + typing prompt + `<kbd>⌘K</kbd>`
        - `.rail-group` navigation buttons with sliding white `.g-rail-ind` and `.rail-badge` counts
        - `.rail-foot` context switcher (Portal / Role Switcher + Account + Accent Swatches + Sign Out)
    - `<main class="g-panel">`
      - `.g-panel-light` subtle radial cursor light follow
      - `.page-head` (Display `h1` + `.page-sub` + `.page-actions`)
      - Content slot (`.bento` 12-col grid with `.s3 .s4 .s5 .s6 .s7 .s8 .s12`)
- Global overlays:
  - `.palette-wrap` Command Palette (`⌘K` / `Ctrl+K`) searching members, units, activities, tasks, approvals, invoices, and quick portal/accent switching.
  - `.toasts` Notification stack with auto-progress timer bar.
  - `.timer-pill` Fixed bottom floating pill when a Live Meeting (`M06`) or Roll-Call Round (`M32`) is active.

## 2. Bento Cards, KPIs & Data Visualization

- **KPI Card (`.kpi`)**:
  - Top row: `.kpi-ic` circular frosted icon container + `.trend.up` or `.trend.down` pill.
  - Number: `.kpi-num` with `tabular-nums` odometer/counter formatting.
  - Highlight variant: `.kpi.revenue` uses deep gradient from `--accent` to `--accent-deep` with white text.
- **Segmented Filter Pill (`.seg`)**:
  - Sliding `.pill` dark indicator behind active `button[aria-pressed="true"]`.
- **Tab Bar (`.tabs`)**:
  - Glowing `--accent` bottom underline indicator + numeric count pills (`em`).
- **Stacked Vertical Bars (`.rbars`)**:
  - `.rb-cost` (solid dark) + `.rb-profit` (diagonal hatched `--accent` stripes) + hover floating `.rb-tip`.
- **Interactive SVG Donut (`.donut`) & Progress Ring (`.ring`)**:
  - Hovering/focusing a legend item highlights its SVG arc (`stroke-width: 30px`) and dims siblings (`opacity: 0.28`), updating `.donut-mid` dynamically.
- **Kanban Board (`.board`)**:
  - 4-column glass container (`.card.col`) with `.pcard` cards, `.stage-chip`, `.due-chip`, `.faces` overlapping avatars, and `.track` progress bars.

## 3. Interactive Specialized Kits

### A. Lamp Login (`lamp-login-v5`)
- Two-column `.stage`: left/start `.lamp-col` (SVG pleated lamp with brass harp, pull chain `.cord-hit` with vertical spring drag + click toggle, `.cone` volumetric light beam + floating dust motes), right/end `.login-col` (`.panel-slot` → `.glass` form with `.glass-caustic`, `.glass-sheen`, `.glass-grain`, `.glass-sweep`, `.glass-edge`).
- Includes tone selector (`tungsten` / `ember` / `frost`), sound toggle (synthesized Web Audio click), and an accessible "إضاءة البوابة" fallback button so keyboard/screen-reader/automated browser users can always toggle light and submit effortlessly.

### B. Hanging Scout ID Card (`hanging-cards`, `M04`)
- Aluminum top rail + anchor bracket + dynamic lanyard cord SVG + 3D card wrapper (`.badge-3d-wrapper`, `rotateY(180deg)` on flip).
- 4 card themes: `theme-obsidian`, `theme-holo`, `theme-cyber`, `theme-titanium`.
- Front: UMMAH emblem, Pass ID (`UMH-2026-0042`), Stage/Unit/Patrol, Scout Name, Role Title.
- Back: Magnetic strip, QR code for attendance (`M08`), NFC status badge (`M09`), barcode, and guardian/safety notice (never exposes medical/family data).
- Interactive drag/toss pendulum sway using lightweight damped harmonic motion in Alpine.js.

### C. Glassy Checkout (`glassy-checkout-v2`, `M28`)
- 3-column `.co-grid`:
  - `.co-stage`: 3D tilting interactive payment/receipt card (`.pc`, `.pc-tilt`, `.pc-inner`) with `.co-skins` palette dots, `.pc-chip`, `.pc-nfc`, `.pc-sonar` success rings.
  - `.co-form`: Method tabs (`تحويل / إثبات دفع` manual proof, `بطاقة` card entry, `دفع سريع` hold-to-pay `.co-hold` with `.co-hold-fill` progress).
  - `.co-summary`: Per-child dues breakdown (`.co-items`), quantity/allocation toggle, exemption/promo code (`.co-promo`), and `.co-total` + `.co-receipt` confirmation with confetti burst.

### D. Basketball Hoop Uploader (`basketball-upload`)
- Dual-mode dropzone inside `.basketball-upload-card`:
  - Drop or pick any allowed file (`.pdf`, `.jpg`, `.png`, `.docx`, etc.) → spawns a `.court-file-card` paper sheet with dog-ear corner & extension tag.
  - Drag & release (or click "إرسال للملف") launches the card along a parabolic dotted `.trajectory-overlay-svg` curve into the SVG hoop rim & net with progress bar `.progress-fill` and real multipart form/Livewire upload!

### E. Liquid Glass Hero (`liquid-glass-hero`) & Glassy Footer (`glassy-footer`)
- Used on optional Public Landing Page (`M37`), Join Request (`M01`), and Certificate Verification (`M34`), as well as the bottom of portal views.
- Features frosted `.lh-nav`, `.lh-badge` with sweeping sheen, `.lh-title` with inline glass `.lh-orb`, `.lh-stat` floating card with SVG sparkline, `.gf-panel` footer with `.gf-switch` day/evening room toggle, live green status pulse, and oversized translucent `.gf-wordmark`.
