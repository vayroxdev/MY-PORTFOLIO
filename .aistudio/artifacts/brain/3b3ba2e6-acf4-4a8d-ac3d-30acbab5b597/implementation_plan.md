# Vayrox Development — Cinematic Redesign Implementation Plan

This plan outlines the strategy to transform Vayrox Development into an immersive, cinematic digital studio experience, preserving all functional backend capabilities.

## 1. Visual Identity & Design System (Tokens)
- **Palette Implementation:** Define CSS variables in `index.css` for the Obsidian palette (#151513, #201F1B, #C47748, etc.).
- **Typography:** Enforce the Serif/Sans pairing (Instrument Serif / Geist) site-wide.
- **Motion:** Integrate `framer-motion` for editorial reveals, scroll-triggered animations, and cinematic transitions.
- **Components:** Create reusable "cinematic" primitives (Hero Container, Editorial Grid, Section Masker).

## 2. Phased Implementation Strategy

### Stage 1: Audit & Foundation
- **Audit:** Validate current site map and functional components.
- **Foundation:** Update global CSS tokens, install animation dependencies (`framer-motion`), and normalize typography.

### Stage 2: Cinematic Homepage (The Opening Scene)
- Implement the "opening scene" hero section with masked typography and cinematic imagery.
- Integrate signature scroll interactions.

### Stage 3: Public Experience (Pages & Projects)
- **Work & Detail Pages:** Apply editorial layouts, large-scale media, and meaningful motion for the three core projects.
- **About/Process:** Human-centric, image-led compositions.
- **Services/FAQ:** Accessible, readable content with clean typographic hierarchy.
- **Contact:** Immersive form experience with persistent enquiry handling.

### Stage 4: Operational Portal & Dashboard Refresh
- **Portal & Admin:** Maintain core functional integrity. Apply the new visual identity (palette/type) to ensure brand consistency while prioritizing usability and data density for management tasks.

### Stage 5: Verification & Delivery
- **SEO & Accessibility:** Audit all updated routes, meta descriptions, and semantic accessibility.
- **Performance:** Optimize image assets (lazy loading, responsive crops) and ensure animation performance on mobile.
- **Functionality Testing:** End-to-end test of contact forms, lead storage, admin dashboards, and client portal operations.

## 3. Preservation of Functionality
- Zero functional disruption to:
  - Admin authentication.
  - Enquiry vault storage.
  - FAQ management system.
  - Founder content management.
  - Client portal data retrieval.
  - Analytics and SEO configuration.

## 4. Next Steps
- Upon approval, I will initiate **Stage 1 (Audit & Foundation)** and prepare the global design tokens.
