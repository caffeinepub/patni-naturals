# Specification

## Summary
**Goal:** Build a responsive English marketing website for “Patni Naturals” (masala/spices) with key brand sections, a products listing, and a contact inquiry form that persists submissions in the backend.

**Planned changes:**
- Create a responsive site with navigation to Home, About, Products, Quality/Process, and Contact sections/pages.
- Apply a consistent spice/masala-appropriate visual theme across the site (avoiding a blue-and-purple primary palette).
- Implement a Products section with multiple entries rendered as responsive cards (name, short description, optional attributes).
- Add a Contact section with an inquiry form (name, phone/email, message) with validation, loading, and success/error states.
- Implement backend (single Motoko actor) storage for inquiries with methods to create an inquiry (timestamped) and list inquiries, using stable-compatible storage patterns.
- Add basic SEO/sharing metadata (title, description, favicon if available) and accessibility basics (semantic headings, labeled inputs, keyboard navigation).
- Include generated static brand images (logo, hero/banner, and spice-themed icons) as frontend assets and use them in the UI.

**User-visible outcome:** Visitors can browse Patni Naturals’ brand story, products, and quality/process information on any device, and submit inquiries via a contact form that confirms success or shows errors while storing messages persistently.
