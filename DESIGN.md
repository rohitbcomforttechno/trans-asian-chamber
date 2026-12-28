# Trans Asian Chamber of Commerce & Industry (TACCI) — Spatial 3D Design System (`DESIGN.md`)

## 1. Aesthetic Direction
- **Name**: *Apple Keynote Spatial Web + Photorealistic 3D Orbital Earth*
- **Philosophy**: Inspired by Apple's *Designing Fluid Interfaces* (WWDC 2018) and Apple product keynote pages — zero visual clutter, translucent frosted glass layers over a continuous real-time 3D Earth, crisp optical typography, spring-physics sliders, and uncompromising craft.

## 2. Color Palette

### Spatial Dark Canvas (Pinned 3D Earth Scroll Chapters)
| Token | Value | Role |
|---|---|---|
| `--space-black` | `#000000` | Deep orbital void behind the photorealistic 3D Earth |
| `--glass-dark` | `rgba(12, 16, 26, 0.56)` | Frosted floating sheets (`blur(28px) saturate(180%)`) |
| `--glass-edge` | `rgba(255, 255, 255, 0.16)` | Specular top/inner glass border catching orbital light |
| `--ink-light` | `#F5F5F7` | Primary display text on dark |
| `--ink-silver` | `#A1A1AA` | Supporting copy and metadata on dark |
| `--atmos-blue` | `#38BDF8` | Atmospheric Rayleigh rim & active corridor telemetry |
| `--solar-gold` | `#F5C451` | Primary brand accent, Mumbai HQ beacon, trade arcs |

### Apple Porcelain Light Canvas (Sliders, Bento Services, Awards, Film)
| Token | Value | Role |
|---|---|---|
| `--porcelain` | `#F5F5F7` | Studio gallery canvas |
| `--surface-white` | `#FFFFFF` | Floating Bento cards & slider frames |
| `--ink-dark` | `#1D1D1F` | Primary Apple ink headings (`>16:1` contrast) |
| `--ink-muted` | `#6E6E73` | Secondary descriptions (`>5:1` contrast) |
| `--accent-gold-dark` | `#9A6F08` | High-contrast gold eyebrow accent on light |
| `--accent-blue` | `#0066CC` | Interactive link & subtle active control accent |

## 3. Typography
- **Display & UI**: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif`
  - Hero Display: `clamp(2.8rem, 6vw, 5.2rem)` / `line-height: 1.03` / `letter-spacing: -0.035em`
  - Chapter H2: `clamp(2.1rem, 4vw, 3.6rem)` / `line-height: 1.08` / `letter-spacing: -0.025em`
  - Card H3: `1.25rem–1.5rem` / `line-height: 1.2` / `letter-spacing: -0.015em`
  - Body: `1rem–1.125rem` / `line-height: 1.55` / `letter-spacing: -0.005em`
- **Coordinates / Telemetry**: `'JetBrains Mono', ui-monospace, monospace` with `tabular-nums`.

## 4. Motion & Fluid Physics
- **Scroll-Driven 3D Camera**: A sticky full-viewport Three.js `<Canvas>` drives a photorealistic 3D Earth (NASA Blue Marble albedo + night city lights + bump/topology + water specular + swirling cloud layer + GLSL Rayleigh atmospheric scattering halo + glowing Mumbai-centric Bezier trade corridors). Scroll progress smoothly lerps camera distance, orbital angle, and focus latitude/longitude at 60fps.
- **Interruptible Springs**: Default UI spring (`bounce: 0, duration: 0.45`); momentum slider spring (`bounce: 0.14, duration: 0.5`).
- **Tactile Press Feedback**: `active:scale-[0.97]` immediate response on pointer-down.
- **Accessibility**: Full `prefers-reduced-motion` support across Framer Motion and the 3D loop, plus WebGL ErrorBoundary and graceful static fallback.
