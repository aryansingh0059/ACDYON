# Orbit — Personal Operating System

Orbit is a **Personal Operating System** that connects your work, goals, health, and time into one living gravitational system — so you can see what actually deserves your attention.

🚀 **Live Deployment:** [https://orbit-os-eta.vercel.app/](https://orbit-os-eta.vercel.app/)  
📦 **GitHub Repository:** [https://github.com/aryansingh0059/ACDYON](https://github.com/aryansingh0059/ACDYON)

---

## 🎨 Memphis / Postmodern Design System

Orbit features a bold, characterful **Memphis visual language**:
- **Warm Cream Canvas:** `#F5EFE2`
- **Near-Black Ink & Outlines:** `#17140D` (3px solid outlines)
- **Saturated Flat Palette (No Gradients):** Teal `#12B3A4`, Coral `#FF5B57`, Mustard `#FFC531`, Violet `#6B5BE6`, Sky Blue `#3AA0FF`
- **Hard Offset Shadows:** `8px 8px 0 #17140D` (cards/buttons), `5px 5px 0 #17140D` (pills/chips), `3px 3px 0 #17140D` (tags)
- **Tactile Hover Physics:** `translate(2px, 2px)` with shadow reduction for a physical UI feel
- **Typography:** Display in **Bricolage Grotesque** (700 / 800) + Body in **DM Sans** (400 / 500 / 700) with marker-highlighted headline words
- **CSS-Animated Memphis Confetti:** 9 asymmetrical geometric SVG shapes (triangles, quarter-arcs, squiggles, pluses, half-circles, zigzags)

---

## 🪐 Living Planetary Orbital System

The signature hero visualization features **continuous 60fps mathematical rotation**:
- **Fixed Center Core:** `THIS WEEK / Focus 87` card with 3px black outline and 6px hard shadow.
- **Fixed Concentric Rings:** 3 concentric circular paths (Inner: Work, Study; Middle: Health, Personal; Outer: Projects, Goals).
- **Moving Nodes:** Continuously rotate at organic angular velocities ($2.8^\circ/\text{s} - 7.2^\circ/\text{s}$) with clockwise and counter-clockwise directions.
- **Dynamic Radial Vectors:** Connection lines continuously track moving nodes in real time.
- **Moving Labels:** Attached labels dynamically adjust quadrant orientation to prevent collisions and edge clipping.
- **High Performance:** `requestAnimationFrame` direct-DOM updates (zero full React re-render overhead).

---

## Easter Egg

Orbit contains a hidden Konami-code easter egg.

Sequence:

↑ ↑ ↓ ↓ ← → ← → B A

Entering the sequence navigates to the hidden `/zero-gravity` experience.

---

## 📱 Responsive Support

Verified with **zero horizontal scrolling** at all target breakpoints:
- **390px Mobile:** Dedicated vertical flow with mobile touch chips and horizontal scrolling telemetry tabs.
- **768px Tablet:** Proportional 390px-420px orbit canvas and responsive 2-column subsystem grid.
- **1024px Small Desktop:** Two-column hero and full console telemetry.
- **1440px Large Desktop:** Max-width 1280px container with generous breathing room.

---

## 🔒 Radical Honesty & Product Integrity

- **No fake social proof:** Zero fabricated user counts ("50,000 users"), borrowed logos ("Google, Microsoft"), or fake testimonials.
- **Authentic demo telemetry:** All metrics and tasks are presented transparently as an interactive product demonstration.

---

## 🛠️ Local Development

```bash
npm install
npm run dev
```

Build verification:
```bash
npm run build
```
