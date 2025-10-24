# Design Guidelines: Meera Arthi Sri - UI/UX Designer Portfolio

## Design Approach: Creative Portfolio with Cultural Fusion

**Reference Inspiration**: Drawing from premium portfolio platforms (Behance, Awwwards-winning portfolios) with a unique cultural twist integrating 3D temple aesthetics to represent heritage while maintaining modern, professional design standards.

**Core Principle**: Create a visually stunning portfolio that demonstrates UI/UX expertise through its own exceptional design, balancing professionalism with creative personality.

---

## Color Palette

### Primary Colors (Dark Mode Default)
- **Background**: Deep navy/charcoal gradient `220 25% 12%` to `240 20% 8%`
- **Surface**: Elevated cards `220 20% 18%`
- **Primary Accent**: Vibrant coral/rose `340 85% 65%` - represents creativity and warmth
- **Secondary Accent**: Golden amber `35 90% 60%` - subtle nods to temple gold accents
- **Text Primary**: Crisp white `0 0% 98%`
- **Text Secondary**: Soft gray `220 15% 70%`

### Light Mode (Toggle Available)
- **Background**: Off-white `40 20% 97%`
- **Primary Accent**: Deep coral `340 75% 55%`
- **Secondary Accent**: Rich amber `35 80% 50%`

---

## Typography

**Primary Font**: 'Inter' (Google Fonts) - Modern, professional, excellent readability
**Accent Font**: 'Playfair Display' (Google Fonts) - For name, section headers - adds sophistication

**Scale**:
- Hero Name: text-6xl md:text-7xl lg:text-8xl (Playfair Display, bold)
- Hero Tagline: text-xl md:text-2xl (Inter, light)
- Section Headers: text-4xl md:text-5xl (Playfair Display, semibold)
- Body Text: text-base md:text-lg (Inter, regular)
- Project Titles: text-2xl md:text-3xl (Inter, semibold)

---

## Layout System

**Spacing Units**: Consistent use of Tailwind's 4, 8, 12, 16, 20, 24, 32 units (p-4, m-8, gap-12, etc.)

**Section Padding**: 
- Desktop: py-24 to py-32
- Mobile: py-16 to py-20

**Container Strategy**:
- Full-width backgrounds with inner `max-w-7xl mx-auto px-6 lg:px-8`
- Content sections: `max-w-6xl`
- Text-heavy areas: `max-w-4xl`

---

## Component Specifications

### Navigation Bar
- Sticky, glass-morphism effect with backdrop blur
- Logo (name) on left, navigation links center/right
- Smooth scroll to sections
- Mobile: Hamburger menu with slide-in drawer
- Height: h-20, background with 90% opacity blur

### Hero Section (100vh)
**Layout**: Split design
- **Left 50%**: Name, tagline "UI/UX Designer & Creative Thinker", CTA button "View My Work"
- **Right 50%**: 3D temple model (Three.js) - interactive, rotates gently on scroll/mouse movement
- 3D Temple: Low-poly aesthetic, golden-amber color scheme, subtle glow effects
- Floating particles around temple for depth
- Background: Subtle animated gradient

### About Me Section
**Layout**: Two-column on desktop (40/60 split)
- **Left**: Professional headshot (circular frame with gradient border)
- **Right**: Bio paragraph highlighting UI/UX passion, approach, and journey
- Include metrics: "50+ Designs Created", "2 Years Learning", "Endless Creativity"
- Background: Subtle pattern or mesh gradient

### Technical Skills Section
**Layout**: Grid display (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Skill cards with icons (Figma, Adobe XD, Sketch, Illustrator, HTML/CSS, React, Tailwind)
- Use Font Awesome or Heroicons for tool icons
- Hover effect: Card lifts with shadow increase
- Glassmorphism cards with subtle borders

### Education Section
**Layout**: Timeline design with vertical line
- Cards for each degree with institution logo placeholder
- Bachelor's in CS + Master's in IT at Hindusthan College
- Include graduation years, relevant coursework
- Icons for academic achievements

### Experience Section
**Layout**: Featured card design
- Aviontive LLP internship highlighted in large card
- Role, duration, key responsibilities, achievements
- Company logo placeholder area
- Technology badges used during internship

### Projects Section (Showcase Priority)
**Layout**: Masonry grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-2 with varied heights)

**4 Projects**:
1. **Company Websites** - Professional business site designs
2. **Portfolio Project** - Meta portfolio showcase
3. **Coffee App Design** - Mobile app UI with rich imagery
4. **Honeybee-Themed Webpage** - Figma design with nature aesthetics
5. **Travel Website UI** - Figma concept with destination imagery

**Each Project Card**:
- Large preview image (use placeholder with category)
- Project title, brief description
- Tech stack badges (Figma, Adobe XD, etc.)
- "View Project" link/button
- Hover: Image zoom, overlay with full description

### Contact Section
**Layout**: Centered, clean design
- Section header: "Let's Create Together"
- Email, LinkedIn, Behance/Dribbble links with icons
- Simple contact form: Name, Email, Message fields with coral CTA button
- Social media icons with hover animations
- Background: Gradient similar to hero but inverted

### Footer
- Three-column layout on desktop (About | Quick Links | Social)
- Copyright: "© 2024 Meera Arthi Sri. Crafted with creativity."
- Subtle temple illustration watermark
- Links to all sections for easy navigation

---

## Images

**Hero Section**: NO large hero image - 3D temple model serves as the visual anchor

**About Me**: Professional headshot in circular frame (400x400px)

**Projects**: 
1. Company Websites - corporate/professional website mockup
2. Portfolio Project - creative portfolio design screenshot
3. Coffee App - mobile app screens in phone mockup
4. Honeybee Webpage - nature-themed web design with honey/bee elements
5. Travel Website - destination imagery with booking interface

Use high-quality placeholder images initially, replace with actual project screenshots.

---

## Interactions & Animations

**Minimal, Purposeful Animations**:
- Smooth scroll behavior throughout
- 3D temple gentle rotation on scroll/mouse parallax
- Skill cards: Hover lift effect (transform translate-y-2)
- Project cards: Image zoom on hover (scale-105 transition)
- Section reveals: Fade-in on scroll (intersection observer)
- Navigation: Underline animation on active section

**NO**: Excessive spinning, bouncing, or distracting effects

---

## Responsive Breakpoints

- **Mobile** (< 768px): Single column, stacked sections, hamburger menu
- **Tablet** (768px - 1024px): Two-column grids, condensed spacing
- **Desktop** (> 1024px): Full multi-column layouts, optimal spacing

**Critical Mobile Optimizations**:
- Hero: Stack text above 3D temple (reduce temple size)
- Projects: Single column masonry
- Skills: 2-column grid maximum
- Contact form: Full-width fields

---

## Accessibility

- All interactive elements have focus states with visible rings
- Color contrast exceeds WCAG AA standards
- Alt text for all images
- Keyboard navigation fully supported
- Skip to content link for screen readers
- Semantic HTML structure throughout

---

**Design Philosophy**: This portfolio should itself be a testament to Meera's UI/UX skills - clean, modern, culturally rich, and professionally executed with the 3D temple element serving as a unique signature that sets this portfolio apart.