# Specification

## Summary
**Goal:** Add a reusable CSS utility class for left-to-right gradient text and apply it to the Hero headline phrase “Careers & High-Performing Teams”.

**Planned changes:**
- Add a named, reusable gradient-text utility class in `frontend/src/index.css` with cross-browser properties (linear-gradient background, `background-clip: text`, `-webkit-background-clip: text`, and transparent text fill) matching the site’s existing blue → darker → near-black gradient style.
- Update `frontend/src/components/Hero.tsx` to use the new utility class for the second-line text “Careers & High-Performing Teams”, replacing any duplicated one-off gradient styling while leaving the first-line headline styling unchanged.

**User-visible outcome:** The Hero headline’s second line (“Careers & High-Performing Teams”) displays consistent gradient text using a reusable style, with no change to the first line’s appearance.
