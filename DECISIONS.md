# DECISIONS.md — Orbit Memphis Redesign & Architecture

## 1. Design Direction: Bold Memphis / Postmodern Personal OS

The goal of this redesign was to transform Orbit from a generic dark dashboard into an unmistakable, characterful **Memphis / Postmodern Product Landing Page** while preserving the authentic "Personal Operating System" narrative and living continuous orbital system.

### Core Visual System:
- **Warm Cream Canvas:** `#F5EFE2` baseline creates an editorial, tactile, human feeling.
- **Saturated Flat Palette (Strictly NO Gradients):**
  - Ink / Outlines: Near Black `#17140D`
  - Teal: `#12B3A4`
  - Coral: `#FF5B57`
  - Mustard: `#FFC531`
  - Violet: `#6B5BE6`
  - Sky Blue: `#3AA0FF`
- **3px Solid Black Outlines & Hard Offset Shadows:**
  - `8px 8px 0 #17140D` on large cards/buttons
  - `5px 5px 0 #17140D` on medium pills/chips
  - `3px 3px 0 #17140D` on small tags
  - Tactile hover physics: `translate(2px, 2px)` with shadow reduced to create an authentic physical press feeling.
- **Typography:**
  - Display: `Bricolage Grotesque` (700 / 800) for hero headlines, major section headers, wordmark, and high-impact tags.
  - Body: `DM Sans` (400 / 500 / 700) for readable, uncluttered body copy and UI telemetry.
  - Marker-highlighted headline words: rotated flat background rectangles behind keywords ("tabs" in Mustard, "open." in Teal).
- **Memphis Confetti:** 9 asymmetrical geometric SVG shapes (triangles, quarter-arcs, squiggles, pluses, half-circles, zigzags) animated via pure CSS keyframes (drift, bob, sway, slow spin) behind hero content.

## 2. Living Planetary Orbital System (Continuous 60fps Rotation)

The radial hero visualization remains the signature product interaction, fully styled in the Memphis visual language:
- **Fixed Center Core:** White/Mustard card with 3px black border and 6px hard shadow displaying `THIS WEEK / Focus 87`.
- **Fixed Concentric Orbital Rings:** 3 concentric circular paths (Inner, Middle, Outer) with 2px/3px black strokes.
- **Moving Nodes:** Each life plane (`WORK`, `STUDY`, `HEALTH`, `PERSONAL`, `PROJECTS`, `GOALS`) continuously rotates around its orbit at distinct angular velocities ($7.2^\circ/\text{s}, 6.8^\circ/\text{s}, 4.8^\circ/\text{s}, 4.5^\circ/\text{s}, 3.2^\circ/\text{s}, 2.8^\circ/\text{s}$) with organic direction variation.
- **Dynamic Radial Vectors:** Connection lines continuously calculate $(x_2, y_2)$ endpoints on every frame to track moving nodes.
- **Moving Labels:** Attached labels dynamically adjust quadrant orientation to prevent edge clipping or center collisions.
- **Zero Re-Render Overhead:** Driven by `requestAnimationFrame` direct-DOM manipulation via refs.

## 3. Radical Honesty & Product Integrity

The assessment explicitly prohibits fake social proof. We built the **Honesty Section** directly into the information architecture:
- High-impact near-black `#17140D` section rejecting vanity metrics.
- Explicit commitments:
  - *No fake users.* No fabricated "50,000 users" claims.
  - *No borrowed logos.* No unearned enterprise trust badges.
  - *No invented testimonials.* No fictional customer praise.

## 4. Multi-Viewport Responsive QA

- **390px (Mobile):** One-column vertical flow, mobile touch chip bar for 1-tap life plane inspection, no horizontal scrolling.
- **768px (Tablet):** Proportional 390px canvas, responsive stage tabs, horizontal-scrollable timeline strip.
- **1024px (Small Desktop):** Two-column hero, 440px orbit canvas, full console grid.
- **1440px (Large Desktop):** 1280px max container with generous editorial spacing.

## 5. Secret Route Easter Egg: `/zero-gravity`

- Activated by typing the **Konami Code** (`↑ ↑ ↓ ↓ ← → ← → B A`) anywhere on the homepage (with input/textarea isolation).
- Rather than an overlay or popup, it triggers a real route transition to `/zero-gravity`:
  1. A 450ms screen compression & disengagement transition activates (`[ORBIT_CORE] Gravity disengaged...`).
  2. Router navigates to the dedicated hidden route `/zero-gravity`.
  3. The normal circular physics are disengaged: the 6 life plane nodes float weightlessly through the canvas with slow, smooth harmonic drift.
  4. The center displays `ZERO GRAVITY` with subtitle *“Orbit without the orbit.”*.
  5. After 3.2s, reveals the philosophical message: *“Even chaos has an orbit.”*.
  6. Includes a clean *“Back to your orbit →”* action to restore gravity and return to `/`.
  7. Supports direct URL access and page reloads.
  8. Zero references to candidate, hiring, or assessment; crafted strictly as an authentic in-universe fictional product feature.
