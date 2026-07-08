# StitchSpec - AI-Powered Garment Analysis Platform

A modern, fully responsive Next.js application for turning fashion images into tailor-ready production briefs using AI analysis.

## Project Overview

StitchSpec is a complete design system and web application with the following features:

- **Landing Page** - Beautiful hero section with features overview
- **Upload Screen (Step 1)** - Image upload with 4 card states
- **Results Dashboard (Step 3)** - Comprehensive analysis results with 3-column layout
- **Export Screen (Step 4)** - PDF generation and download with confetti animation
- **Dashboard** - User project management
- **Component Library** - Design system reference page

## Getting Started

### Prerequisites

- Node.js 18+ (uses pnpm)
- Modern browser with ES6+ support

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
app/
├── page.tsx                 # Landing page (home)
├── upload/
│   └── page.tsx            # Upload screen (Step 1)
├── results/
│   └── page.tsx            # Results dashboard (Step 3)
├── export/
│   └── page.tsx            # Export screen (Step 4)
├── dashboard/
│   └── page.tsx            # User dashboard
├── components/
│   └── page.tsx            # Component library reference
├── layout.tsx              # Root layout with Inter font
└── globals.css             # Design system tokens and styles

components/
├── navbar.tsx              # Sticky navigation header
├── hero-section.tsx        # Hero section with visual
├── how-it-works.tsx        # 4-step process section
├── features-section.tsx    # 3 main feature blocks
├── footer.tsx              # Footer with links
└── progress-indicator.tsx  # 4-step progress bar
```

## Routing & Navigation

### Key Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with hero and features |
| `/upload` | Upload (Step 1) | Image upload with state variants |
| `/results` | Results (Step 3) | Analysis dashboard with measurements |
| `/export` | Export (Step 4) | PDF preview and download |
| `/dashboard` | Dashboard | User project management |
| `/components` | Component Lib | Design system reference |

### Navigation Flow

1. **Landing Page** → Click "Upload Your Design" or "Connect Wallet"
2. **Upload Page** → Select file and click "Analyse"
3. **Results Page** → View analysis and click "Download"
4. **Export Page** → Download PDF or start new design
5. **Dashboard** → Manage projects or create new

## Design System

### Colors (Dark Mode Only)

```css
Primary:        #4F46E5
Primary Hover:  #6366F1
Secondary:      #A78BFA
Accent:         #10B981
Warning:        #F59E0B
Error:          #EF4444
Surface 0:      #111827 (background)
Surface 1:      #1F2937 (cards)
Surface 2:      #374151 (elevated)
Surface 3:      #4B5563 (borders)
Text Primary:   #F9FAFB
Text Secondary: #D1D5DB
Text Muted:     #9CA3AF
```

### Typography

- **Font**: Inter (from Google Fonts)
- **Display**: 48px, weight 800, -1.5px tracking
- **H1**: 32px, weight 700, -0.8px tracking
- **H2**: 24px, weight 700, -0.5px tracking
- **H3**: 20px, weight 600
- **H4**: 18px, weight 600
- **Body Large**: 16px, weight 400, line-height 1.7
- **Body Small**: 14px, weight 400, line-height 1.6
- **Caption**: 12px, weight 500, 0.3px tracking, UPPERCASE

### Spacing & Radius

- **Base Unit**: 8px (multiples: 4, 8, 12, 16, 24, 32, 48, 64, 96px)
- **Button Radius**: 10px
- **Card Radius**: 16px
- **Panel Radius**: 20px
- **Pill Radius**: 999px

### Shadows

```css
Card Shadow:     0 4px 24px rgba(0, 0, 0, 0.35)
Elevated Shadow: 0 8px 48px rgba(79, 70, 229, 0.15)
Button Glow:     0 4px 20px rgba(79, 70, 229, 0.4)
```

## Key Components

### Navbar
- Sticky header with logo and navigation
- Desktop menu with links
- Mobile hamburger menu with slide-in drawer
- "Connect Wallet" CTA button

### Hero Section
- Full viewport height with background glows
- Eyebrow badge with pulsing indicator
- Gradient text headline
- CTA buttons and trust indicators
- Dashboard preview card on right

### Progress Indicator
- 4-step pill-based progress bar
- Active (indigo), completed (emerald), upcoming (muted) states
- Responsive connector lines
- Accessible step labels

### Upload Card (4 States)
1. **Empty** - Dashed border, upload icon
2. **Drag Over** - Solid indigo border, filled background
3. **Selected** - Image preview with file info
4. **Uploading** - Progress bar with animated shimmer

### Results Dashboard
- Sticky top bar with progress
- 3-column layout (desktop) → stacked (mobile)
- Left sidebar with design info and quick actions
- Center avatar preview with body type toggle
- Right panel with measurements, suggestions, notes

### Export Page
- Success animation with scaled icon
- CSS-based confetti animation on mount
- PDF mock card with realistic styling (white background only)
- Download panel with secondary actions
- Checklist of included items

## Responsive Design

### Breakpoints

- **Mobile**: 375px - 767px (1 column)
- **Tablet**: 768px - 1023px (2 columns)
- **Desktop**: 1024px - 1440px (3 columns)
- **Large Desktop**: 1440px+ (max-width container)

### Mobile Optimizations

- Hidden elements: desktop menus, connector lines
- Reduced padding: 16px (mobile) → 24px (tablet) → 32px (desktop)
- Single column layouts collapse from grid
- Touch-friendly button sizes: minimum 44×44px

## Features & Functionality

### Interactive Elements

- **Navigation**: Smooth scrolling, active link states
- **Mobile Menu**: Hamburger toggle with slide-in animation
- **Form States**: Focus, error, disabled, loading states
- **Progress Tracking**: Visual step indicator across all screens
- **Confetti Animation**: CSS keyframes on export page
- **Shimmer Effect**: Loading animations on progress bars
- **Hover States**: Card elevations, button transforms

### State Management

- Component-level state using React hooks
- Local state for card variants, menu toggles
- No external state management needed for current scope

## Animation Standards

- **Duration**: 200ms - 350ms
- **Timing**: `cubic-bezier(0.4, 0, 0.2, 1)` (ease)
- **Transitions**: opacity, transform, background-color
- **CSS Animations**: fadeIn, shimmer, spin, pulse, slide-in, confetti-fall

## Accessibility

- Semantic HTML (main, section, nav, footer)
- ARIA labels on icon buttons
- Focus states on all interactive elements
- Color contrast WCAG AA compliant
- Touch targets minimum 44×44px
- Alt text on meaningful images

## Building & Deployment

### Development

```bash
pnpm dev
```

Starts dev server with hot module replacement.

### Production Build

```bash
pnpm build
pnpm start
```

### Deploy to Vercel

```bash
# Push to GitHub first
git push

# Deploy via Vercel dashboard or CLI
vercel
```

The application is optimized for Vercel deployment with:
- Next.js 16 App Router
- React 19 with Server Components
- Tailwind CSS 4 (no build config needed)
- Inter font from Google Fonts

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android 90+)

## Performance Optimizations

- Server-rendered layout with streaming
- Optimized font loading (Google Fonts subset)
- CSS animations use GPU acceleration (transform, opacity)
- No external image URLs (gradients only)
- Lucide React icons (lightweight SVG)

## File Structure Reference

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   ├── globals.css         # Design system + animations
│   ├── page.tsx            # Home/landing
│   ├── upload/page.tsx     # Step 1
│   ├── results/page.tsx    # Step 3
│   ├── export/page.tsx     # Step 4
│   ├── dashboard/page.tsx  # Dashboard
│   └── components/page.tsx # Component library
├── components/
│   ├── navbar.tsx
│   ├── hero-section.tsx
│   ├── how-it-works.tsx
│   ├── features-section.tsx
│   ├── footer.tsx
│   └── progress-indicator.tsx
├── package.json
├── tsconfig.json
├── next.config.mjs
└── README.md (this file)
```

## Design System Documentation

For detailed design system specifications including:
- Complete component variants
- All button and input states
- Confidence indicators
- Loading states
- Error states
- Alert patterns
- Typography scale

See: `STITCH_SPEC_DESIGN_SYSTEM.md`

## Troubleshooting

### Navbar not sticky
- Check that z-index: 50 is applied
- Verify backdrop-filter support in browser

### Colors not matching spec
- Colors are defined in `globals.css` as CSS variables
- All hex values match exactly (no Tailwind defaults)
- Ensure dark mode is enabled on html element

### Responsive layout breaking
- Check viewport meta tag in layout.tsx
- Verify breakpoints: mobile < 768px, tablet 768-1023px, desktop 1024px+

### Animations not playing
- Check that CSS animations are defined in globals.css
- Verify no CSS resets disable animations
- Check browser DevTools performance/animations tab

## Future Enhancements

- API integration for image analysis
- User authentication & project saving
- PDF generation & download
- Share links for tailor collaboration
- Advanced measurement adjustment UI
- Real-time collaboration features

---

Built with Next.js 16, React 19, Tailwind CSS 4, and Lucide React icons.
