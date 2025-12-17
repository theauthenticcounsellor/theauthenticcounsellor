# Design Guidelines: The Authentic Counsellor Website Revamp

## Design Approach
**Reference-Based Approach**: Inspired by Michelle J Cox's minimalist aesthetic combined with conversion-focused counselling platforms. Clean, warm, approachable design that builds trust while driving bookings.

## Core Design Elements

### Typography System
- **Primary Font**: Google Fonts "Cormorant Garamond" (elegant serif for headings)
- **Secondary Font**: "Inter" or "Work Sans" (clean sans-serif for body)
- **Hierarchy**:
  - Hero Headline: 3xl-4xl (mobile) / 5xl-6xl (desktop), light weight
  - Section Headings: 2xl-3xl, medium weight
  - Subheadings: xl-2xl, regular weight  
  - Body Text: base-lg, regular weight, relaxed line-height (1.7-1.8)
  - CTAs: lg, medium weight

### Layout System
**Spacing Primitives**: Tailwind units 4, 8, 12, 16, 20, 24, 32
- Section padding: py-16 (mobile) / py-24-32 (desktop)
- Component gaps: gap-8, gap-12
- Container max-widths: max-w-6xl for content, max-w-4xl for text blocks

### Component Library

**Navigation**
- Fixed/sticky header with soft shadow on scroll
- Logo left, navigation center, "Book Free Call" CTA right
- Mobile: Hamburger menu with full-screen overlay
- Links: Home, About Megan, Services, Testimonials, Contact

**Hero Section**
- Full-viewport height (90vh) with Narrabeen beach background image
- Centered overlay with semi-transparent panel
- Headline structure: Pain point question → Promise statement
- Primary CTA ("Book Your Free 15-Min Call") with blurred background
- Subtle scroll indicator

**About Megan Section**
- Two-column split (desktop): Megan's professional photo left (40%), content right (60%)
- Single column (mobile): Photo top, content below
- Photo: Rounded corners (lg), soft shadow
- Content: Authentic voice, "What makes me different" callouts
- Secondary CTA at bottom

**Services Cards**
- Grid layout: 1 column (mobile) / 2 columns (tablet) / 3 columns (desktop)
- Card structure: Icon/image top, title, brief description, duration/format details
- Hover effect: Subtle lift with shadow
- Each card includes "Learn More" link
- Services: Individual Counselling, Couples Counselling, Walk n Talk Therapy, Telehealth, NDIS, Free Consultation

**Conversion Elements**
- Persistent floating CTA button (bottom-right corner, appears after scroll)
- Strategic CTA placement: After hero, after about section, after services, before footer
- CTA variations: "Book Free Call", "Start Your Journey", "Let's Talk"
- Phone number prominently displayed in header (mobile: click-to-call)

**Testimonials Section**
- Masonry or carousel layout with 2-3 testimonials visible
- Card design: Quote, client name, brief context
- Minimal decoration, focus on authentic words
- Spacious padding within cards

**Footer**
- Three-column layout (desktop): Contact info, Quick links, Newsletter signup
- Single column (mobile): Stacked sections
- Includes: Phone, email, locations (St Leonards, Narrabeen), social links
- Accreditation badges: ACA membership
- Trust elements: "NDIS Registered Provider"

### Images

**Required Images**:

1. **Hero Background**: Serene Narrabeen beach scene - golden sand, turquoise water, soft waves, morning/late afternoon light. Should convey peace, openness, hope. Full-width, high-quality, optimized for web.

2. **Megan's Professional Photo**: Warm, approachable portrait. Natural lighting, soft smile, professional yet authentic. Positioned in About section, size approximately 500x600px, maintaining aspect ratio.

3. **Service Icons/Images**: Simple, minimalist icons or abstract images for each service type. Subtle, not distracting.

4. **Optional Beach/Nature Accents**: Subtle background patterns or section dividers using beach-inspired textures (sand, water patterns) at very low opacity.

### Responsive Behavior
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Mobile-first approach
- Hero text: Reduce size significantly on mobile, maintain readability
- Services grid: 1→2→3 columns
- Navigation: Full menu → Hamburger at md breakpoint
- Padding reduction on mobile: py-12 instead of py-24

### Conversion Copy Framework
**Hero**: "Feeling stuck in unhealthy patterns? You deserve relationships that feel authentic and fulfilling."
**About**: "I'm Megan, and I understand the frustration of feeling alone in your struggles..."
**Services**: Benefit-driven descriptions focusing on outcomes, not features
**CTAs**: Action-oriented, removal of friction ("Free 15-minute call—no commitment")

### Accessibility & SEO
- Semantic HTML5 structure (header, nav, main, section, footer)
- ARIA labels for interactive elements
- Alt text for all images (descriptive, keyword-rich)
- Meta descriptions for SEO optimization
- Proper heading hierarchy (h1→h6)
- Focus states for keyboard navigation
- Sufficient contrast ratios throughout

### Animation Strategy
**Minimal, purposeful animations only**:
- Fade-in on scroll for section entries (subtle, once)
- Smooth scroll for anchor links
- CTA button subtle pulse effect
- Navigation transition on mobile
- No parallax, no excessive motion

This design creates a warm, trustworthy environment that guides visitors toward booking while maintaining the minimalist, clean aesthetic Megan desires.