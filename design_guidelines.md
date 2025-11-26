# Design Guidelines: Rebellious Brutalist-Cyberpunk Portfolio

## Design Approach
**Hybrid Brutalist-Cyberpunk Aesthetic** - Raw, unapologetic layouts with aggressive geometric shapes, high-contrast elements, and cyberpunk neon accents. Think luxury streetwear meets hacker terminal.

## Typography System

**Primary Font**: "Space Grotesk" (Google Fonts) - For brutalist headers and statements
**Secondary Font**: "JetBrains Mono" (Google Fonts) - For code-like elements and tech details
**Accent Font**: "Bebas Neue" (Google Fonts) - For manifesto and oversized statements

**Hierarchy**:
- Hero/Manifesto: 96px-128px, ultra-bold, extreme letter-spacing
- Section Headers: 64px-72px, bold, uppercase
- Project Titles: 32px-48px, medium weight
- Body Text: 16px-18px, regular, increased line-height for readability
- Code/Tech Labels: 14px, monospace

## Layout System

**Spacing Units**: Tailwind 4, 8, 12, 16, 24, 32 for consistent rhythm
**Grid**: Asymmetric brutalist grid - break traditional alignment rules
**Containers**: max-w-7xl for main content, full-bleed sections for impact
**Vertical Rhythm**: py-24 to py-32 for desktop sections, py-12 to py-16 mobile

## Section Specifications

### 1. Hero Section (100vh)
Full-viewport glitch-text introduction with custom animated cursor following mouse. Large brutalist typography displaying name with staggered letter reveal. Include geometric shapes (thick borders, angular frames) overlaying the background. Small floating label showing current role "BTech CS Engineer / Code Rebel". Navigation fixed top with minimal links (WORK, MANIFESTO, PLAYGROUND, CONTACT).

### 2. Personal Manifesto Section
Oversized typography (128px+) with scroll-triggered word reveals. Each line of the manifesto appears with slight rotation and scale animation. Content: 3-4 powerful statements about Aayush's approach to engineering and innovation. Background: brutalist geometric patterns, harsh angles. Layout: Full-width, words breaking traditional margins.

### 3. Projects as Animated Posters (Grid Layout)
Display 2 projects (Power Mate, Insurezy) as large poster-style cards in asymmetric grid (one larger than other). Each card features:
- Bold project name in Bebas Neue
- Tech stack displayed as glowing tags
- Hover: Image zooms slightly, overlay gradient shift, border glitch effect
- Click reveals full project details in modal/expanding section
- Include abstract geometric overlays on project images

**Images**: Two project preview images - one showing ML dashboard/graphs for Power Mate, one showing healthcare dashboard for Insurezy

### 4. Internships as Swipeable Tape-Deck Cards
Horizontal scrolling carousel with snap points showing internship cards designed like vintage tape decks or trading cards. Each card (400px width):
- Company logo area (top)
- Role in bold typography
- Duration and location in monospace
- Key achievements as bullet points
- Gradient borders with glow effect
- Swipe with mouse drag or scroll, smooth momentum scrolling

Display: Pepcoding Education and IBM SkillBuild internships

### 5. Achievements Drop-In Section
Grid of achievement cards (2x2 on desktop, stacked mobile) that drop into view with staggered timing and slight bounce. Each card:
- Large icon or badge graphic
- Achievement title
- Brief description
- Metallic border effect

Achievements: Smart India Hackathon winner, IBM certification, UPGRAD DSA, IIT Kanpur certifications, Volleyball gold medal

### 6. Tech Playground Interactive Grid
3-4 column grid showcasing skills with unique interactions per skill:
- **Java/Spring Boot**: Hover triggers expanding concentric circles
- **React/JavaScript**: Glitch flicker text effect
- **Python/ML**: Particle explosion on hover
- **Docker/AWS**: Magnetic pull effect where cursor attracts the element
- **SQL/Database**: Pulse animation radiating outward

Each skill card includes icon (use Devicons via CDN), skill name, proficiency indicator (brutal progress bar).

### 7. Contact/CTA Section
Full-width section with brutalist form layout. Large "LET'S BUILD SOMETHING DANGEROUS" heading. Contact form with thick borders, sharp corners. Include social links (LinkedIn, GitHub, Email) as large interactive buttons with hover distortion effects.

## Component Library

**Buttons**: Thick borders (4px), sharp corners, uppercase text, hover: inverse colors + slight skew transform
**Cards**: Hard shadows (8px offset), no border-radius, asymmetric layouts
**Forms**: Brutalist inputs with visible heavy borders, monospace labels
**Navigation**: Fixed top bar, minimal links, underline hover effects with glitch
**Modals**: Full-screen takeover with dramatic entrance animations

## Animation Principles

**On Scroll**: Stagger reveals, slight rotation entrance
**Hover Effects**: Glitch, scale, skew, color shift - aggressive and immediate
**Page Load**: Sequential reveals from top to bottom with 100ms delays
**Transitions**: 200ms for hover, 400ms for major state changes
**Cursor**: Custom cursor that enlarges over interactive elements, changes shape on different sections

## Icons & Assets

**Icons**: Devicons CDN for tech stack icons, Heroicons for UI elements
**Images**: 
- Hero: Abstract geometric/cyberpunk cityscape background (dark, moody)
- Project previews: Screenshots of Power Mate ML dashboard and Insurezy healthcare interface
- Profile: Optional glitch-style portrait photo

## Accessibility

- Maintain high contrast text-to-background ratios despite dark theme
- All interactive elements have 44px minimum touch targets
- Focus states: thick outline with offset, highly visible
- Animations respect prefers-reduced-motion
- Alt text for all images
- Semantic HTML structure maintained despite brutalist aesthetics

## Responsive Behavior

**Desktop (1024px+)**: Full brutalist grid layouts, all animations active
**Tablet (768px-1023px)**: 2-column grids become single column, maintain animations
**Mobile (<768px)**: Stack all sections, simplify animations, swipeable sections remain horizontal
**Navigation**: Hamburger menu on mobile with full-screen overlay

This portfolio breaks conventions while maintaining usability - raw, rebellious energy in every pixel.