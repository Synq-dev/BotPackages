# Design Guidelines: Discord Bot Development Packages Website

## Design Approach
**Reference-Based Approach** inspired by modern developer tools (Discord, Vercel, Linear, Stripe) with a vibrant, tech-forward aesthetic that balances professionalism with playful energy suitable for the Discord developer community.

## Core Design Principles
- **Tech-Forward Vibrance**: Bold, saturated colors with strong contrast against dark backgrounds
- **Crystal Clarity**: Clear hierarchy, scannable information, instant value communication
- **Developer Trust**: Clean, modern aesthetic that signals technical competence and reliability

---

## Color Palette

### Dark Mode Primary (Default)
- **Background Base**: 222 47% 11% (rich dark slate)
- **Background Elevated**: 222 47% 14% (card surfaces)
- **Primary Brand**: 235 86% 65% (vibrant Discord-inspired blue)
- **Success/Accent**: 142 71% 45% (energetic green for CTAs and success states)
- **Text Primary**: 0 0% 98% (crisp white)
- **Text Secondary**: 220 9% 70% (muted gray)
- **Border Subtle**: 217 33% 17% (soft dividers)

### Accent Colors (Strategic Use)
- **Starter Tier**: 266 85% 70% (soft purple)
- **Advanced Tier**: 199 89% 60% (cyan blue)
- **Pro Tier**: 142 71% 45% (premium green)

---

## Typography

**Primary Font Family**: 'Inter' (Google Fonts) - modern, technical, excellent readability
**Accent Font**: 'Space Grotesk' (Google Fonts) - for headlines with tech personality

### Type Scale
- **Hero Headline**: text-5xl md:text-6xl lg:text-7xl, font-bold, Space Grotesk
- **Section Headers**: text-3xl md:text-4xl, font-bold, Space Grotesk
- **Package Titles**: text-2xl, font-semibold, Inter
- **Body Text**: text-base md:text-lg, Inter
- **Pricing**: text-4xl md:text-5xl, font-bold, Inter
- **Captions/Labels**: text-sm, font-medium, uppercase tracking

---

## Layout System

**Tailwind Spacing Primitives**: Use 4, 8, 12, 16, 20, 24, 32 units for consistent rhythm
- Section padding: py-20 md:py-32
- Card padding: p-6 md:p-8
- Component spacing: space-y-8 md:space-y-12
- Grid gaps: gap-6 md:gap-8

**Container Strategy**:
- Max width: max-w-7xl mx-auto
- Horizontal padding: px-6 md:px-8
- Package cards: max-w-sm per card in grid

---

## Component Library

### Hero Section
- **Height**: min-h-screen with flex centering, NOT forced 100vh
- **Layout**: Two-column on desktop (60/40 split - content/visual)
- **Background**: Subtle gradient from background-base to slightly lighter with animated gradient mesh or geometric pattern overlay
- **CTA Button**: Large (px-8 py-4), green accent color, strong shadow, subtle hover lift
- **Supporting Elements**: Trust indicators ("500+ bots deployed", "24/7 support") below CTA

### Package Cards
- **Structure**: 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- **Card Design**: 
  - Elevated background with border using tier accent color (border-t-4)
  - Rounded corners (rounded-2xl)
  - Subtle hover state: translate-y lift with increased shadow
  - Each card ~400px height minimum for content balance
- **Price Display**: Large, bold at top with currency symbol
- **Feature Lists**: Checkmark icons (from Heroicons) with clear hierarchy
- **CTA Button**: Full-width, tier-specific accent color, prominent

### Features/Extras Grid
- **Layout**: 4-column grid (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4)
- **Card Style**: Icon + Title + Short description, subtle background, compact
- **Icons**: Heroicons outline style, accent color, 2xl size

### Contact Section
- **Layout**: Two-column (form + info side-by-side on desktop)
- **Form Style**: 
  - Clean input fields with focus states (ring-2 ring-primary)
  - Labels above inputs
  - Textarea for message
  - Submit button matches hero CTA style
- **Supporting Info**: Discord link, email, response time estimate

### Navigation (Optional Sticky)
- **Style**: Minimal, logo + smooth scroll links
- **Background**: Backdrop blur (backdrop-blur-lg) with semi-transparent dark background
- **Mobile**: Hamburger menu with slide-in panel

---

## Animations & Interactions

**Minimal, Purposeful Motion**:
- Scroll-triggered fade-ins for sections (opacity + translateY)
- Hover states: subtle scale (scale-105) and shadow increases
- Button interactions: slight bounce on click
- NO distracting continuous animations
- Package cards: gentle hover lift (duration-300)

---

## Visual Enhancements

**Background Treatments**:
- Hero: Animated gradient mesh or subtle geometric pattern
- Sections: Alternating subtle background tints for depth
- Package section: Slightly lighter background to emphasize cards

**Shadows & Depth**:
- Cards: shadow-xl with colored glow matching tier accent
- Buttons: shadow-lg on hover
- Elevated elements: Multiple shadow layers for depth

**Icons**: Use Heroicons exclusively via CDN for consistency

---

## Images Section

### Hero Section Image
**Type**: Illustration or 3D render of Discord bot dashboard, code editor with bot logo, or abstract tech visualization
**Placement**: Right side of hero (40% width on desktop), hidden on mobile
**Style**: Modern, vibrant, matching color palette with slight glow effect
**Purpose**: Visual interest and context without overwhelming the CTA

### Package Section (Optional)
**Type**: Small icon/badge for each tier at card top
**Style**: Simple, geometric badges matching tier accent colors

**No other images required** - focus on clean, icon-driven design with strong typography and color

---

## Mobile Responsiveness

- Hero: Stack vertically, hide hero image, center content
- Packages: Single column stack with full-width cards
- Features: 2-column on tablet, 1-column on mobile
- Contact: Stack form and info vertically
- Typography: Reduce scale appropriately (use responsive text classes)
- Padding: Reduce to py-12 and px-4 on mobile

This design creates a professional, modern experience that builds trust while maintaining the energetic, tech-forward personality appropriate for Discord bot development services.