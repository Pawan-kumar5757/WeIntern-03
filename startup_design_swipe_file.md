# Startup Landing Page Swipe File

This document contains research on modern startup landing pages and the key design decisions that make them effective.

## 1. Linear (linear.app)
Linear is famous for setting the standard of the modern "developer tools" aesthetic.

**Key Design Decisions:**
1. **Mouse-Tracking Glow Effect:** Cards on the landing page have a subtle, responsive gradient glow that tracks the user's mouse cursor, making the interface feel alive and highly interactive.
2. **Deep Dark Mode & High Contrast:** They utilize a very deep, near-black background (`#0A0A0A`) with high-contrast white text, punctuated by vibrant primary accent colors (purples/blues).
3. **Typography:** Precision typography using Inter. The font scaling across breakpoints is flawless, giving a highly technical yet legible feel.

## 2. Vercel (vercel.com)
Vercel's design prioritizes speed, clarity, and bold contrasts.

**Key Design Decisions:**
1. **Gradient Text Headlines:** The hero section frequently uses `linear-gradient` overlays applied as `-webkit-background-clip: text` to make primary value propositions visually striking.
2. **Micro-Interactions:** Buttons and links scale subtly on hover with smooth transition timings, avoiding abrupt jumps while providing immediate feedback.
3. **Minimalist Grid Layouts:** Content features are rigorously organized into strict CSS grids with faint borders (1px solid `rgba(255,255,255,0.1)`), keeping the layout structured without feeling heavy.

## 3. Notion (notion.so)
Notion relies on approachability and clean, block-based UI.

**Key Design Decisions:**
1. **Ample Whitespace:** Extreme use of padding and margin ensures the cognitive load is kept to an absolute minimum.
2. **Monochrome + Illustration:** The core UI is largely black and white, but personality is injected through custom, hand-drawn style illustrations.
3. **Sticky Navigation:** A slim, functional sticky navbar ensures CTAs and navigation are always one click away without eating into screen real-estate.

## 4. Superhuman (superhuman.com)
Superhuman focuses entirely on the "premium" and "exclusive" aesthetic.

**Key Design Decisions:**
1. **Immersive Hero:** Full viewport-height hero sections that force the user to focus on a singular, powerful statement.
2. **Glassmorphism:** Navigation and overlay elements use backdrop-filters to create frosted glass effects that feel incredibly modern and native to the OS.
3. **Paced Scrolling Animations:** Elements fade and slide up sequentially (`transition-delay: 100ms`, `200ms`, etc.) as the user scrolls, keeping them engaged.

## 5. Loom (loom.com)
Loom is playful, friendly, and conversion-focused.

**Key Design Decisions:**
1. **Prominent, Distinctive CTAs:** Buttons use vivid colors that contrast heavily with the background and feature subtle drop shadows for depth.
2. **Video-First:** Embedded lightweight HTML5 videos auto-playing in the background or within UI mockups to immediately demonstrate product value.
3. **Social Proof Validation:** Immediately below the hero section, an organized grid of trusted company logos provides instant credibility.

---

### Implementation Choice for WeIntern
For the WeIntern redesign, we implemented **Linear's mouse-tracking card glow effect** and **Vercel's gradient text styling**.
- **Card Glow:** Achieved via JavaScript calculating mouse X/Y relative to the element and updating CSS custom variables (`--mouse-x`, `--mouse-y`) fed into a `radial-gradient` `::before` pseudo-element.
- **Gradient Text:** Achieved in CSS using `background: linear-gradient()` coupled with `-webkit-background-clip: text`.
