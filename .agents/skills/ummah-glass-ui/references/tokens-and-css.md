# UMMAH Glass UI — CSS Tokens, Surfaces & Keyframes

## 1. Core Theme Variables (`:root`)

```css
:root {
  --font: "Cairo", "Tajawal", "IBM Plex Sans Arabic", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --serif: "Instrument Serif", "Amiri", Georgia, serif;
  --mono: "Space Mono", ui-monospace, SFMono-Regular, monospace;

  --page: #cfc4b6;
  --ink: #161412;
  --ink-2: #2f2b27;
  --muted: #554f48;
  --faint: #857e75;

  --card: color-mix(in srgb, var(--accent-2) 8%, rgba(255, 255, 255, 0.62));
  --card-bg: linear-gradient(
    155deg,
    color-mix(in srgb, var(--accent-2) 7%, rgba(255, 255, 255, 0.74)),
    color-mix(in srgb, var(--accent-2) 10%, rgba(255, 255, 255, 0.4))
  );
  --card-2: rgba(255, 255, 255, 0.5);
  --soft: rgba(255, 255, 255, 0.55);
  --soft-2: rgba(255, 255, 255, 0.78);
  --line: rgba(40, 24, 20, 0.09);
  --line-2: rgba(40, 24, 20, 0.14);
  --edge: color-mix(in srgb, var(--accent-2) 30%, rgba(255, 255, 255, 0.55));
  --edge-card: color-mix(in srgb, var(--accent-2) 22%, rgba(255, 255, 255, 0.7));

  --chrome: color-mix(in srgb, color-mix(in srgb, var(--accent-deep) 72%, #1e1614) 46%, transparent);
  --chrome-inset: color-mix(in srgb, color-mix(in srgb, var(--accent-deep) 55%, #120c0b) 40%, transparent);
  --chrome-hover: rgba(255, 255, 255, 0.16);
  --chrome-ink: #ffffff;
  --chrome-dim: rgba(255, 255, 255, 0.64);
  --panel: color-mix(in srgb, var(--accent-2) 14%, rgba(255, 255, 255, 0.1));
  --smoke: color-mix(in srgb, var(--accent-deep) 34%, rgba(30, 16, 13, 0.86));

  --solid: #171513;
  --on-solid: #ffffff;
  --peach: #f6a36d;
  --green: #1a9e5c;
  --green-bg: rgba(35, 170, 100, 0.16);
  --red: #e0484d;
  --red-bg: rgba(229, 72, 77, 0.14);
  --amber: #e39b12;
  --blue: #5b6f8f;
  --violet: #7b55e8;

  --glass-shadow: 0 30px 70px -34px rgba(40, 28, 16, 0.5);
  --card-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65), 0 22px 44px -32px rgba(50, 36, 22, 0.55);
  --pop-shadow: 0 30px 70px -22px rgba(30, 22, 14, 0.45), 0 4px 14px -6px rgba(30, 22, 14, 0.12);
  --veil: linear-gradient(180deg, rgba(40, 30, 20, 0.06), rgba(40, 30, 20, 0.24));

  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-soft: cubic-bezier(0.32, 0.72, 0, 1);
  --rail-w: 68px;
  --r-card: 30px;
}
```

## 2. Accent Palettes (`[data-accent="..."]`)

| Key | `--accent` | `--accent-2` | `--accent-deep` | Best Portal/Context |
|---|---|---|---|---|
| `burgundy` (default) | `#9b2343` | `#d4687f` | `#66122b` | Group Management & Default |
| `coral` | `#f0694f` | `#ff9b82` | `#cf4b35` | Camps & Field Events |
| `teal` | `#13a487` | `#46d6b4` | `#0b7a65` | Parent & Financial Checkout |
| `ocean` | `#2f7cf6` | `#74a9ff` | `#1d58cc` | Member / Sea & Operations |
| `amber` | `#e08a1e` | `#f8bd62` | `#b86a0c` | Leader Cockpit & Cubs |
| `violet` | `#7c5cf0` | `#ab95ff` | `#5b3bd1` | Super Admin & System Health |

## 3. RTL Adaptations Checklist

- Rail sits on the **inline-start** (`right` in RTL): `.g-panel` uses `margin-inline-start: var(--rail-gap)` and `padding-inline-start: calc(max(0px, -1 * var(--rail-gap)) + clamp(14px, 1.6vw, 26px))`.
- Rail collapse button `.rail-toggle` uses `inset-inline-end: 19px` (when open: `inset-inline-end: -15px`), and its chevron SVG rotates `180deg` naturally for RTL.
- Tooltips `.g-rail-btn[data-tip]::after` open toward `inset-inline-start: calc(100% + 16px)` so they float cleanly into the panel area.
- Slide-over detail sheets `.layer.sheet` justify to `flex-end` (left edge in RTL) and enter from `-70px` (`translateX(-70px)` in RTL).
- Toasts anchor to `inset-inline-end: 22px; bottom: 22px;`.
- Carets, timeline lines (`inset-inline-start: 61px`), and status left/right bars (`.un-ticket`, `.coming-list`) use logical properties (`border-inline-start`, `inset-inline-start`, `text-align: start`).

## 4. Lamp Login Tokens (`lamp-login-v5`)

- Dark studio background (`#030305` → `#0d0d12`), vertical slats mask, floor gradient, vignette, ambient grain.
- Three light tones via `data-tone`:
  - `tungsten` (`--lux-1: 255 214 150`, `--lux-2: 255 184 96`, `--lux-3: 255 150 58`)
  - `ember` (`--lux-1: 255 202 186`, `--lux-2: 255 148 124`, `--lux-3: 236 94 86`)
  - `frost` (`--lux-1: 224 237 255`, `--lux-2: 160 199 255`, `--lux-3: 100 148 240`)
- Glass login slot enters with 3D perspective swing (`rotateY(28deg)` mirrored for RTL → `rotateY(0)`) once the lamp cord is pulled (`.stage.lit`), plus optional direct quick-turn-on button for accessibility.
