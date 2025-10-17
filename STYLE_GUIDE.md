# Luxerram Design System & Style Guide

## Brand Identity

### Brand Essence
Luxerram embodies **sophisticated minimalism** — where every element serves a purpose, every pixel commands attention, and every interaction feels premium.

### Brand Personality
- **Confident**: Never apologetic, always authoritative
- **Refined**: Attention to detail in every touchpoint
- **Modern**: Contemporary without being trendy
- **Elite**: Exclusive yet accessible

---

## Color Palette

### Primary Colors

#### Luxury White
- **Hex**: `#FFFFFF`
- **Tailwind**: `bg-luxury-white`
- **Usage**: Primary background, large sections, breathing space
- **Psychology**: Purity, sophistication, spaciousness

#### Luxury Black
- **Hex**: `#000000`
- **Tailwind**: `bg-luxury-black` / `text-luxury-black`
- **Usage**: Primary text, footer, bold statements
- **Psychology**: Authority, luxury, timelessness

#### Luxury Gold
- **Hex**: `#CBB26A`
- **RGB**: `rgb(203, 178, 106)`
- **Tailwind**: `bg-luxury-gold` / `text-luxury-gold`
- **Usage**: CTAs, accents, hover states, highlights
- **Psychology**: Prestige, exclusivity, value

### Secondary/Utility Colors

#### Gray Scale
- `#F9FAFB` - Off-white backgrounds (gray-50)
- `#F3F4F6` - Subtle sections (gray-100)
- `#E5E7EB` - Borders, dividers (gray-200)
- `#9CA3AF` - Secondary text (gray-400)
- `#6B7280` - Muted text (gray-500)

#### Functional Colors
- **Success**: `#10B981` (green-500)
- **Error**: `#EF4444` (red-500)
- **Warning**: `#F59E0B` (amber-500)
- **Info**: `#3B82F6` (blue-500)

### Color Usage Rules

1. **Background**: Always start with white (`#FFFFFF`)
2. **Sections**: Alternate between white and off-white (`gray-50`)
3. **Text Hierarchy**:
   - Headings: `#000000` (black)
   - Body: `#000000` with 70% opacity (`text-luxury-black/70`)
   - Secondary: `#000000` with 50-60% opacity
4. **CTAs**: Gold background with white text
5. **Accents**: Use gold sparingly for maximum impact
6. **Hover States**: Reduce gold opacity or shift to black

---

## Typography

### Font Families

#### Playfair Display (Display Font)
- **Usage**: Headings (h1-h4), hero text, section titles
- **Weights**: 400, 500, 700
- **Character**: Elegant, sophisticated, high-contrast serif
- **Source**: Google Fonts
- **Fallback**: Georgia, serif

```css
font-family: 'Playfair Display', Georgia, serif;
```

#### Inter (Body Font)
- **Usage**: Body text, buttons, forms, UI elements
- **Weights**: 400, 500, 600, 700
- **Character**: Clean, modern, highly legible sans-serif
- **Source**: Google Fonts
- **Fallback**: -apple-system, system-ui, sans-serif

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Type Scale

| Element | Size | Line Height | Letter Spacing | Weight |
|---------|------|-------------|----------------|--------|
| Hero Title | 80-144px | 1.1 | 0.15em | 400 |
| h1 | 60-96px | 1.1 | 0.05em | 400 |
| h2 | 48-72px | 1.2 | 0.025em | 400 |
| h3 | 36-48px | 1.3 | 0.01em | 500 |
| h4 | 24-32px | 1.4 | normal | 500 |
| Body Large | 20-24px | 1.6 | normal | 400 |
| Body | 16-18px | 1.7 | normal | 400 |
| Small | 14px | 1.5 | 0.01em | 400 |
| Caption | 12px | 1.4 | 0.05em | 500 |
| Button | 14px | 1 | 0.1em | 500 |

### Typography Best Practices

1. **Headings**: Always use Playfair Display
2. **Body Text**: Use Inter for maximum readability
3. **Generous Leading**: Minimum 1.6x line-height for body
4. **Letter Spacing**: 
   - Tight for body text
   - Wide for uppercase labels (0.1-0.15em)
   - Very wide for hero titles (0.15em+)
5. **Max Width**: Keep body text under 75 characters (~700px)
6. **Contrast**: Minimum 4.5:1 for body, 3:1 for large text

---

## Spacing System

### Base Unit: 4px

Using Tailwind's default spacing scale (4px base):

| Token | Value | Usage |
|-------|-------|-------|
| `1` | 4px | Tight spacing, borders |
| `2` | 8px | Icon gaps, badges |
| `3` | 12px | Button padding (vertical) |
| `4` | 16px | Small gaps, card padding |
| `6` | 24px | Medium gaps |
| `8` | 32px | Large gaps, section padding |
| `12` | 48px | XL gaps |
| `16` | 64px | Section spacing |
| `20` | 80px | Large section spacing |
| `24` | 96px | Hero spacing |
| `32` | 128px | Section dividers |

### Spacing Guidelines

1. **Section Padding**: 
   - Mobile: `py-16` (64px)
   - Desktop: `py-32` (128px)

2. **Container Max Width**: 
   - Content: `max-w-4xl` (896px)
   - Wide: `max-w-6xl` (1152px)
   - Full: `max-w-7xl` (1280px)

3. **Element Spacing**:
   - Between paragraphs: `mb-6` (24px)
   - Between sections: `mb-16` or `mb-20` (64-80px)
   - Between cards: `gap-6` or `gap-8` (24-32px)

4. **Whitespace Philosophy**:
   - More is more for luxury
   - Use negative space as a design element
   - Never crowd elements

---

## Components

### Buttons

#### Primary Button
```tsx
className="btn-primary"
// px-8 py-4 bg-luxury-gold text-white font-inter font-medium 
// tracking-wider uppercase text-sm hover:scale-105
```

**Usage**: Main CTAs, form submissions
**States**: Default, Hover (scale 1.05), Active (scale 1), Disabled (opacity 50%)

#### Secondary Button
```tsx
className="btn-secondary"
// px-8 py-4 border-2 border-luxury-black text-luxury-black
// hover:bg-luxury-black hover:text-white
```

**Usage**: Alternative actions, "Learn More" type buttons
**States**: Default, Hover (inverted colors)

### Cards

#### Luxury Card
```tsx
className="luxury-card"
// bg-white border border-luxury-black/10 shadow-sm
// hover:shadow-2xl hover:-translate-y-2
```

**Usage**: Service cards, project cards, content blocks
**Padding**: `p-8` or `p-12` depending on context
**Hover**: Lift effect (-translate-y-2) + enhanced shadow

### Form Inputs

```tsx
className="input-luxury"
// w-full px-6 py-4 border border-luxury-black/20 bg-white
// focus:border-luxury-gold
```

**Requirements**:
- Generous padding (py-4)
- Clear focus states (gold border)
- No rounded corners (brand-aligned)
- Placeholder text at 50% opacity

### Links

```tsx
className="link-luxury"
// text-luxury-black hover:text-luxury-gold transition-colors
```

**Underline**: Optional, context-dependent
**Hover**: Always gold color

---

## Layout & Grid

### Grid System

Use Tailwind's grid utilities:

```tsx
// 2 columns on mobile, 3 on desktop
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
```

### Responsive Breakpoints

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| `sm:` | 640px | Large mobile |
| `md:` | 768px | Tablet |
| `lg:` | 1024px | Desktop |
| `xl:` | 1280px | Large desktop |
| `2xl:` | 1536px | Extra large |

### Mobile-First Approach

Always design for mobile first, then enhance for desktop:

```tsx
// Mobile: full width, Desktop: half width
className="w-full lg:w-1/2"

// Mobile: stack, Desktop: row
className="flex flex-col md:flex-row"
```

---

## Animation & Motion

### Principles

1. **Subtle**: Never distracting
2. **Purposeful**: Every animation has a reason
3. **Fast**: Quick transitions (200-300ms)
4. **Smooth**: Always use easing functions

### Animation Tokens

```tsx
// Durations
duration-200  // Fast (hover states)
duration-300  // Medium (transitions)
duration-500  // Slow (page elements)
duration-700  // Very slow (hero animations)

// Easing
ease-in       // Accelerate
ease-out      // Decelerate (most common)
ease-in-out   // Smooth both ends
```

### Common Patterns

#### Fade In
```tsx
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
```

#### Scale on Hover
```tsx
whileHover={{ scale: 1.05 }}
transition={{ duration: 0.3 }}
```

#### Stagger Children
```tsx
variants={{
  container: {
    animate: {
      transition: { staggerChildren: 0.1 }
    }
  }
}}
```

### Splash Animation Sequence

1. **Fade In**: 0-0.5s (logo appears)
2. **Scale Up**: 0.5-2s (logo grows to 1.06x)
3. **Hold**: 2-2.5s (pause at scale)
4. **Blur Out**: 2.5-3s (blur + fade to homepage)

---

## Imagery

### Photography Style

- **High-end**: Professional, polished
- **Muted Colors**: Desaturated, sophisticated
- **Negative Space**: Lots of breathing room
- **Composition**: Rule of thirds, leading lines
- **Lighting**: Soft, natural, high-key preferred

### Image Specifications

| Usage | Dimensions | Format | Max Size |
|-------|-----------|---------|----------|
| Hero | 1920x1080 | WebP/AVIF | 500KB |
| Project | 1200x800 | WebP | 300KB |
| Thumbnail | 600x400 | WebP | 100KB |
| OG Image | 1200x630 | JPG | 200KB |

### Video

- **Format**: MP4 (H.264)
- **Resolution**: 1920x1080
- **Frame Rate**: 24-30fps
- **Duration**: 10-15 seconds (loop)
- **Size**: < 5MB
- **Audio**: Removed (muted background only)

---

## Icons

### Icon Library
Using **React Icons** (Font Awesome icons preferred)

### Icon Sizes
- Small: `size={16}`
- Medium: `size={20}`
- Large: `size={24}`
- Hero: `size={48}`

### Icon Usage
- Always pair with text labels
- Use gold color for accents
- Consistent stroke weight
- Align with baseline or center

---

## Accessibility

### Requirements

1. **Color Contrast**: 
   - Body text: Minimum 4.5:1
   - Large text: Minimum 3:1
   - Interactive elements: 3:1

2. **Focus Indicators**:
   - Visible focus ring (gold)
   - Min 2px outline
   - Never remove outline

3. **Semantic HTML**:
   - Use proper heading hierarchy
   - `<nav>`, `<main>`, `<footer>` tags
   - `<button>` for actions, `<a>` for links

4. **ARIA Labels**:
   - Add to icon-only buttons
   - Label form inputs
   - Describe modal purposes

5. **Keyboard Navigation**:
   - All interactive elements tabbable
   - Logical tab order
   - Escape closes modals

---

## Writing Style

### Voice & Tone

- **Authoritative**: We know our craft
- **Confident**: Never hedging or apologetic
- **Precise**: No fluff, every word matters
- **Aspirational**: Speak to ambition

### Language Guidelines

1. **Be Direct**: "We transform brands" not "We try to help brands"
2. **Use Strong Verbs**: Command, craft, engineer, elevate
3. **Avoid Jargon**: Clear over clever
4. **Short Sentences**: Maximum impact
5. **Active Voice**: "We create" not "Created by us"

### Examples

✅ **Good**:
> "We craft brand experiences that command attention and drive results."

❌ **Avoid**:
> "Our team works hard to try and create hopefully effective branding solutions that might help your business grow."

---

## Performance Standards

### Lighthouse Targets

- **Performance**: > 90
- **Accessibility**: > 95
- **Best Practices**: > 95
- **SEO**: > 95

### Optimization Checklist

- [ ] Images optimized (WebP/AVIF)
- [ ] Lazy loading implemented
- [ ] Fonts preloaded
- [ ] Critical CSS inlined
- [ ] JavaScript code-split
- [ ] Unused code removed
- [ ] Analytics loaded asynchronously

---

## Mobile Design

### Touch Targets

- **Minimum Size**: 44x44px (Apple) / 48x48px (Material)
- **Spacing**: Minimum 8px between targets
- **Buttons**: Full width on mobile for CTAs

### Mobile Patterns

1. **Navigation**: Hamburger menu (if needed) or bottom nav
2. **Forms**: One column, large inputs
3. **Cards**: Stack vertically, full width
4. **Typography**: Slightly smaller scale (0.8-0.9x)
5. **Spacing**: Reduce by ~30% vs desktop

---

## Usage Examples

### Service Card

```tsx
<div className="luxury-card p-8 group">
  <div className="text-luxury-gold mb-6">
    <ServiceIcon size={48} />
  </div>
  <h3 className="font-playfair text-2xl mb-4">Service Title</h3>
  <p className="text-luxury-black/70 mb-6">Description text</p>
  <button className="btn-secondary w-full">Learn More</button>
</div>
```

### Section Header

```tsx
<div className="text-center mb-16">
  <h2 className="section-title">Section Title</h2>
  <p className="section-subtitle">
    Compelling description that explains the section.
  </p>
</div>
```

### Hero Section

```tsx
<section className="h-screen flex items-center justify-center">
  <div className="text-center max-w-5xl px-4">
    <h1 className="font-playfair text-8xl tracking-widest mb-8">
      LUXERRAM
    </h1>
    <p className="text-2xl text-luxury-black/80 mb-12">
      Where Creativity Meets Luxury.
    </p>
    <div className="flex gap-6 justify-center">
      <button className="btn-primary">Primary Action</button>
      <button className="btn-secondary">Secondary Action</button>
    </div>
  </div>
</section>
```

---

## File Naming Conventions

### Components
- PascalCase: `MyComponent.tsx`
- Descriptive: `AIConsultancy.tsx` not `AI.tsx`

### Assets
- kebab-case: `hero-image.jpg`
- Descriptive: `project-fashion-brand.jpg`

### Routes
- lowercase: `/admin`, `/privacy`
- Descriptive URLs

---

## Version History

- **v1.0.0** (October 2025): Initial style guide
- Future updates will be documented here

---

**Maintained by**: Luxerram Design Team  
**Last Updated**: October 2025  
**Questions**: info@luxerram.com

