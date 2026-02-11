# EPCLO - Luxury Wood & Epoxy Resin Furniture

A stunning, immersive website for EPCLO, showcasing luxury handcrafted furniture pieces made from solid wood and epoxy resin.

## 🎨 Design Philosophy

**Organic Minimalism** - Where raw wood meets flowing resin in a digital gallery experience.

- **Color Palette**: Deep anthracite (#1a1a1a) base with amber (#D4A574) and smoky blue (#6B8E9F) accents
- **Typography**: Inter font family for modern, clean aesthetics
- **Visual Identity**: Minimalist EPCLO logo with sophisticated animations

## ✨ Key Features

### Advanced Animations & Effects

1. **Resin Cursor Trail** 
   - Custom Canvas/WebGL particle system
   - Creates flowing resin effect following mouse movement
   - Gradient particles with physics simulation

2. **Scroll-Bound Hero Animation**
   - GSAP-powered parallax scrolling
   - Logo fades and scales as background imagery emerges
   - Smooth transitions between sections

3. **Horizontal Scroll Gallery**
   - Portfolio scrolls horizontally like a dining table
   - Glassmorphism card effects
   - Hover animations with scale and reveal effects

4. **Text Reveal Masking**
   - Character-by-character animations
   - "Pouring" effect for headlines
   - Staggered animations for impact

5. **Interactive Timeline**
   - 6-step production process visualization
   - Scroll-triggered animations
   - Active state indicators

### Page Sections

- **Landing Page**: Immersive hero with tagline "Zastavte čas v hloubce dřeva" (Stop time in the depth of wood)
- **Portfolio**: Horizontal scrolling gallery of furniture masterpieces
- **The Process**: Interactive timeline from tree selection to final polish
- **Showroom**: Product grid with hover effects and glassmorphism
- **Contact**: Minimalist form with "Let's create your unique piece"

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom configuration
- **Animations**: 
  - GSAP with ScrollTrigger
  - Framer Motion
  - Custom Canvas animations
- **Performance**: 
  - Lazy loading
  - Smooth scroll
  - Hardware-accelerated animations

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Development

The development server runs at `http://localhost:3000`

### Project Structure

```
/app
  - globals.css       # Global styles and Tailwind
  - layout.tsx        # Root layout with cursor effect
  - page.tsx          # Main page composition

/components
  - ContactForm.tsx   # Contact form with glassmorphism
  - HeroSection.tsx   # Landing section with scroll animations
  - HorizontalGallery.tsx  # Portfolio horizontal scroll
  - Logo.tsx          # EPCLO logo component
  - Navigation.tsx    # Sticky navigation with glassmorphism
  - ProcessTimeline.tsx    # Interactive 6-step timeline
  - ResinCursor.tsx   # Custom cursor trail effect
  - Showroom.tsx      # Product grid section
```

## 🎯 Performance Optimizations

- ES modules for better tree-shaking
- Lazy loading of components
- Optimized animations with `will-change` and `transform3d`
- Smooth scroll with CSS `scroll-behavior`
- Canvas animations with `requestAnimationFrame`

## 📝 Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme:
```typescript
colors: {
  anthracite: '#1a1a1a',
  amber: '#D4A574',
  smokyBlue: '#6B8E9F',
  resin: '#3D5A73',
}
```

### Content
All content is in Czech. Modify text directly in component files under `/components`.

## 🔒 Security

- No vulnerabilities detected in dependencies
- Code reviewed and approved
- Secure form handling (frontend only - backend implementation needed)

## 📄 License

ISC

## 🤝 Contributing

This is a showcase website. For production use, consider:
- Implementing actual backend for contact form
- Adding CMS integration for products
- Optimizing images with Next.js Image component
- Adding analytics and SEO metadata
- Implementing e-commerce functionality if needed

---

**Crafted with precision** - Each line of code, like each piece of furniture, is carefully designed and executed.