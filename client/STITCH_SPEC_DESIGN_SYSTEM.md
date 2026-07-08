# StitchSpec – Complete Design System & Implementation Guide

**Version:** 1.0  
**Last Updated:** April 2026  
**Status:** Ready for Implementation

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Design Foundations](#design-foundations)
3. [Component Library](#component-library)
4. [Screen Specifications](#screen-specifications)
5. [Global Guidelines](#global-guidelines)
6. [v0.dev Implementation Checklist](#v0dev-implementation-checklist)

---

# Design Philosophy

StitchSpec must feel:

- **Simple** — Minimal cognitive load
- **Fast** — Results in under 5 seconds
- **Professional** — Resembles modern design tools
- **Mobile-first** — Optimized for tailor use on-device

**Core Principle:** Every screen should answer "What should I do next?"

---

# Design Foundations

## Color Palette

All colors must be used EXACTLY as specified. No substitutions or Tailwind defaults.

### Primary Colors

| Name | Hex | Use Case |
|------|-----|----------|
| Primary | `#4F46E5` | CTAs, active states, focus rings |
| Primary Hover | `#6366F1` | Button hover state |
| Primary Muted | `#EEF2FF` | Light backgrounds, callouts |

### Secondary Colors

| Name | Hex | Use Case |
|------|-----|----------|
| Secondary | `#A78BFA` | Labels, secondary text, accents |

### Accent Colors

| Name | Hex | Use Case |
|------|-----|----------|
| Accent | `#10B981` | Success, confidence high, completion |
| Accent Dark | `#059669` | Accent hover state |
| Accent Light | `#D1FAE5` | Success backgrounds |

### Status Colors

| Name | Hex | Use Case |
|------|-----|----------|
| Warning | `#F59E0B` | Medium confidence, caution |
| Warning Light | `#FEF3C7` | Warning backgrounds |
| Error | `#EF4444` | Error states, low confidence |
| Error Light | `#FEE2E2` | Error backgrounds |

### Surface Colors (Dark Mode Only)

| Name | Hex | Use Case |
|------|-----|----------|
| Surface 0 | `#111827` | Page background |
| Surface 1 | `#1F2937` | Card backgrounds, sections |
| Surface 2 | `#374151` | Component backgrounds, buttons |
| Surface 3 | `#4B5563` | Borders, dividers, separators |

### Text Colors

| Name | Hex | Use Case |
|------|-----|----------|
| Text Primary | `#F9FAFB` | Headings, primary copy |
| Text Secondary | `#D1D5DB` | Secondary copy, labels |
| Text Muted | `#9CA3AF` | Disabled, hints, metadata |
| Text Disabled | `#6B7280` | Disabled states |

---

## Typography System

**Primary Font:** Inter from Google Fonts  
**Fallback:** System UI stack  
**Load:** Next.js `next/font/google`

### Font Weights Used

- `400` — Body text, regular copy
- `500` — Labels, captions, UI text
- `600` — Subheadings, component labels
- `700` — Headings, titles
- `800` — Display, hero text

### Typography Scale

| Level | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| Display | 48px | 800 | 1.2 | -1.5px | Hero headlines |
| H1 | 32px | 700 | 1.3 | -0.8px | Page titles |
| H2 | 24px | 700 | 1.35 | -0.5px | Section headers |
| H3 | 20px | 600 | 1.4 | — | Subsection headers |
| H4 | 18px | 600 | 1.4 | — | Component titles |
| Body Large | 16px | 400 | 1.7 | — | Primary body copy |
| Body Small | 14px | 400 | 1.6 | — | Secondary copy |
| Caption | 12px | 500 | 1.5 | 0.3px | Labels, metadata |

### Line Height Rules

- Body text: `1.6–1.7` for readability
- Headings: `1.2–1.4` for visual hierarchy
- Minimum 14px for body text (accessibility)
- No decorative fonts below 14px

---

## Spacing System

**Base Unit:** 8px  
**Scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px

All margins, padding, gaps use multiples of 8px.

### Responsive Padding

- Mobile (`<768px`): 16px
- Tablet (`768px–1199px`): 24px
- Desktop (`≥1200px`): 32px

---

## Border Radius

| Component | Radius | CSS Class |
|-----------|--------|-----------|
| Buttons | 10px | `rounded-[10px]` |
| Input fields | 12px | `rounded-[12px]` |
| Cards | 16px | `rounded-[16px]` |
| Large panels | 20px | `rounded-[20px]` |
| Pills/badges | 999px | `rounded-full` |

---

## Shadow System

### Card Shadow

```css
box-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
```

Used on: Cards, surface containers.

### Elevated Shadow (Indigo Glow)

```css
box-shadow: 0 8px 48px rgba(79, 70, 229, 0.15);
```

Used on: Floating panels, modals, elevated containers.

### Button Glow Shadow

```css
box-shadow: 0 4px 20px rgba(79, 70, 229, 0.4);
```

Used on: Primary buttons, CTAs, focus states.

### No Drop Shadows on Mobile

Reduce shadow on mobile (`<768px`) to `0 2px 8px rgba(0,0,0,0.15)` for performance.

---

## Button System

### Primary Button

- **Background:** `#4F46E5`
- **Hover:** `#6366F1`
- **Height:** 48px (36px small variant)
- **Padding:** 16px horizontal (15px text)
- **Border Radius:** 10px
- **Font:** 15px weight 600
- **Shadow:** Button glow `0 4px 20px rgba(79,70,229,0.4)`
- **Transition:** `0.2s ease`
- **Active State:** `scale(0.97)`

### Secondary Button

- **Background:** Transparent
- **Border:** 1.5px `#374151`
- **Color:** `#F9FAFB`
- **Hover Background:** `#1F2937`
- **Height:** 48px
- **Border Radius:** 10px
- **Transition:** `0.2s ease`

### Ghost Button

- **Background:** None
- **Border:** None
- **Color:** `#A78BFA`
- **Hover Color:** `#6366F1`
- **Transition:** `0.2s ease`

### Icon Button

- **Size:** 40×40px
- **Background:** `#374151`
- **Hover:** `#4B5563`
- **Border Radius:** 10px
- **Icon Size:** 20px (default), 24px (hero)
- **Stroke Width:** 1.5px

### Button States

All buttons support:

- **Default:** Full opacity, normal shadow
- **Hover:** Color change, subtle shadow increase
- **Active:** `scale(0.97)` press effect
- **Disabled:** `opacity-0.5`, `cursor-not-allowed`, no shadow
- **Loading:** Spinner animation, disabled state

---

## Icon System

### Icon Library

**Only use:** Lucide React icons

### Icon Sizing

- Default: 20px
- Hero/CTA: 24px
- Small UI: 16px
- Large display: 32px

### Icon Styling

- **Stroke Width:** 1.5px (consistent weight)
- **Color:** Inherit from text color or explicit color
- **Alignment:** Center with `flex items-center justify-center`

### Icon Usage Rules

- Never use emojis
- Always provide `strokeWidth={1.5}`
- Use semantic icon names (e.g., `Download`, `Check`, `AlertCircle`)
- Maintain consistent sizing within a section

---

## Animation System

### Timing Specs

- **Standard transition:** `200ms cubic-bezier(0.4, 0, 0.2, 1)`
- **Page transitions:** `350ms cubic-bezier(0.4, 0, 0.2, 1)`
- **Shimmer/load animations:** `1.5s infinite`
- **Confetti/celebration:** `0.8s–1.6s ease-in`

### Common Animations

#### Fade In + Slide Up (Page Load)

```css
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

animation: fadeSlideUp 350ms cubic-bezier(0.4, 0, 0.2, 1);
```

#### Card Hover

```css
transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
&:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 48px rgba(79, 70, 229, 0.15);
}
```

#### Shimmer Load

```css
@keyframes shimmer {
  0%, 100% {
    background-position: -1000px 0;
  }
  50% {
    background-position: 1000px 0;
  }
}

background: linear-gradient(
  90deg,
  #374151 0%,
  #4B5563 50%,
  #374151 100%
);
background-size: 1000px 100%;
animation: shimmer 1.5s infinite;
```

#### Spin (Loading)

```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

animation: spin 1s linear infinite;
```

#### Pulse (Live State)

```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```

---

## Layout System

### Desktop (1200px+)

- Max-width: 1280px centered
- 3-column grid layouts common
- Sidebar + main content + panel
- Gap: 32px

### Tablet (768px–1199px)

- Full width with padding 24px
- 2-column grids
- Sidebars collapse to drawers
- Gap: 24px

### Mobile (<768px)

- Full width with padding 16px
- 1-column stacked layouts
- Drawers for sidebars
- Gap: 16px

### Container Queries

For components that need responsive adjustments inside containers, use CSS Container Queries (modern browsers).

---

## Responsive Patterns

### Mobile-First Approach

1. Start with single-column mobile layout
2. Add 2-column at `md: (768px)`
3. Upgrade to 3-column at `lg: (1200px)`

### Breakpoint Handling

- **sm:** 640px
- **md:** 768px
- **lg:** 1024px
- **xl:** 1280px

### Common Responsive Patterns

```jsx
// 1-col mobile → 2-col tablet → 3-col desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

```jsx
// Hide on mobile
<div className="hidden md:block">Desktop Only</div>

// Hide on desktop
<div className="md:hidden">Mobile Only</div>
```

---

# Component Library

## Input Components

### Text Input

- **Background:** `#1F2937` (`Surface 1`)
- **Border:** 1.5px `#374151` (`Surface 2`)
- **Focus Border:** 1.5px `#4F46E5`
- **Focus Shadow:** `0 0 0 3px rgba(79, 70, 229, 0.2)`
- **Height:** 48px
- **Padding:** 16px horizontal
- **Border Radius:** 12px
- **Font:** 15px / 400 `#F9FAFB`
- **Placeholder:** `#6B7280`

#### States

- **Default:** Normal styling above
- **Focused:** Border + shadow as above
- **Error:** Border `#EF4444`, shadow `0 0 0 3px rgba(239, 68, 68, 0.15)`
- **Disabled:** `opacity-0.5`, `cursor-not-allowed`

### File Upload Input

- **Border:** 1.5px dashed `#4B5563`
- **Background:** `#1F2937`
- **Padding:** 40px
- **Border Radius:** 20px
- **Drag Over:** Border solid 2px `#4F46E5`, bg `rgba(79, 70, 229, 0.06)`
- **Text:** 14px `#9CA3AF`

---

## Progress & Status Components

### Step Progress Indicator (4-Step)

Structure: `Upload → Analyse → Preview → Export`

#### Step States

| State | Background | Text | Icon |
|-------|-----------|------|------|
| Active | `#4F46E5` | white | — |
| Completed | `#10B981` | white | Lucide Check |
| Upcoming | `#374151` | `#9CA3AF` | — |

- **Height:** 32px
- **Padding:** 8px horizontal + 12px horizontal (text)
- **Border Radius:** 999px (pill)
- **Font:** 13px weight 600
- **Connector Lines:** 1px `#4B5563` (or `#10B981` if completed)

### Confidence Pill

Used to show measurement confidence level.

#### High Confidence

- **Background:** `#D1FAE5`
- **Text:** `#065F46` 12px weight 600
- **Pill:** `px-3 py-1 rounded-full`
- **Bar:** 85% fill `#10B981`

#### Medium Confidence

- **Background:** `#FEF3C7`
- **Text:** `#92400E` 12px weight 600
- **Bar:** 55% fill `#F59E0B`

#### Low Confidence

- **Background:** `#FEE2E2`
- **Text:** `#991B1B` 12px weight 600
- **Bar:** 30% fill `#EF4444`

### Confidence Bar

- **Height:** 3px
- **Background:** `#374151`
- **Border Radius:** pill (999px)
- **Animation:** None (static for measurement display)

### Progress Bar (Upload)

- **Height:** 4px (default), 6px (large)
- **Background:** `#374151`
- **Fill Color:** `#4F46E5`
- **Border Radius:** pill
- **Animation:** Shimmer left-to-right at ~60–80% for visual feedback

---

## Badge & Tag System

### Garment Tag

- **Background:** `#EEF2FF` (`Primary Muted`)
- **Text:** `#4F46E5` 12px weight 600
- **Padding:** 4px 12px
- **Border Radius:** 999px

### Confidence Badge

- **High:** bg `#D1FAE5` text `#065F46`
- **Medium:** bg `#FEF3C7` text `#92400E`
- **Low:** bg `#FEE2E2` text `#991B1B`
- **Font:** 11px weight 600
- **Padding:** 4px 12px

### AI Badge

- **Background:** Linear gradient `(135deg, #4F46E5, #A78BFA)`
- **Text:** white 11px weight 600
- **Padding:** 4px 12px
- **Border Radius:** 999px
- **Icon:** "✦" or Lucide Sparkles

### Status Badge

- **Ready:** bg `#D1FAE5` text `#065F46` + Lucide Check icon
- **Scanning:** bg `#1F2937` border 1px `#374151` text `#A78BFA` + pulsing dot
- **Error:** bg `#FEE2E2` text `#991B1B` + Lucide AlertCircle

---

## Card & Container System

### Standard Card

- **Background:** `#1F2937` (`Surface 1`)
- **Border Radius:** 16px
- **Padding:** 24px (mobile), 32px (desktop)
- **Shadow:** `0 4px 24px rgba(0,0,0,0.35)`
- **Border:** None (use shadow only)

### Elevated Card (Indigo Glow)

- **Background:** `#1F2937`
- **Border Radius:** 16px
- **Padding:** 24–32px
- **Shadow:** `0 8px 48px rgba(79, 70, 229, 0.15)`

### Glass Card (Glassmorphism)

- **Background:** `rgba(31, 41, 55, 0.7)` with `backdrop-filter: blur(12px)`
- **Border:** 1px `rgba(255,255,255,0.08)`
- **Border Radius:** 16px
- **Padding:** 24–32px

### Suggestion Card (Compact)

- **Background:** `#374151` (`Surface 2`)
- **Border Radius:** 12px
- **Padding:** 12px
- **Layout:** Flex row (image left, content right)
- **Thumbnail:** 56×72px, `border-radius: 8px`
- **Hover:** bg `#4B5563`, `transform: translateY(-2px)`

### Tip Card

- **Background:** `#1F2937`
- **Border Radius:** 12px
- **Padding:** 16px
- **Icon:** 20px `#4F46E5` left
- **Layout:** Flex column, gap 8px
- **Title:** 14px weight 600 `#F9FAFB`
- **Description:** 13px `#D1D5DB`

---

## Modal & Overlay System

### Modal Background

- **Background:** `rgba(17, 24, 39, 0.9)` (dark semi-transparent)
- **Backdrop Filter:** `blur(4px)`
- **Z-index:** 50

### Modal Card

- **Background:** `#1F2937`
- **Border Radius:** 20px
- **Padding:** 32px
- **Shadow:** `0 8px 48px rgba(79, 70, 229, 0.15)`
- **Max Width:** 500px (mobile), 600px (desktop)
- **Position:** Centered both vertically & horizontally

### Drawer (Mobile Sidebar)

- **Width:** 80% (mobile), auto slide-in
- **Background:** `#1F2937`
- **Height:** 100vh
- **Position:** Fixed left / right
- **Animation:** Slide in from side `200ms cubic-bezier(0.4, 0, 0.2, 1)`
- **Z-index:** 40

---

## Skeleton & Loading States

### Skeleton Line

- **Background:** `#374151`
- **Border Radius:** 4px
- **Height:** Varies (h-4, h-5, h-6)
- **Animation:** Shimmer (1.5s infinite)

### Skeleton Pattern

Typical skeleton card:

```
Line 1: h-5 w-3/4 mb-3
Line 2: h-4 w-full mb-2
Line 3: h-4 w-5/6 mb-2
Line 4: h-8 w-1/3 mt-4
```

### Spinner

- **Type:** SVG or CSS-based spinner
- **Color:** `#4F46E5`
- **Size:** 20px (default), 32px (large)
- **Animation:** Rotate 360° over 1s linear infinite
- **Stroke Width:** 2px

### Processing Step List

Shows progress through sequential steps:

```
✓ Step 1 Complete
→ Step 2 In Progress (spinner)
○ Step 3 Pending
```

- **Complete:** Lucide CheckCircle `#10B981`
- **In Progress:** Spinning Lucide Loader2 `#4F46E5`
- **Pending:** Lucide Circle `#4B5563` (muted)
- **Divider:** 1px `#374151`

---

## Callout & Alert System

### Info Callout

- **Border Left:** 3px solid `#4F46E5`
- **Background:** `#EEF2FF`
- **Padding:** 16px
- **Border Radius:** 8px
- **Icon:** Lucide Info 14px `#4F46E5`
- **Text:** 13px `#4F46E5` opacity 0.9

### Warning Callout

- **Border Left:** 3px solid `#F59E0B`
- **Background:** `#FEF3C7`
- **Icon:** Lucide AlertTriangle 14px `#92400E`
- **Text:** 13px `#92400E`

### Success Callout

- **Border Left:** 3px solid `#10B981`
- **Background:** `#D1FAE5`
- **Icon:** Lucide CheckCircle 14px `#065F46`
- **Text:** 13px `#065F46`

### Error Callout

- **Border Left:** 3px solid `#EF4444`
- **Background:** `#FEE2E2`
- **Icon:** Lucide AlertCircle 14px `#EF4444`
- **Text:** 13px `#EF4444`

---

# Screen Specifications

## Screen 1: Landing / Hero Page

### Purpose
Market StitchSpec, showcase features, drive sign-ups.

### Layout Structure

- Full viewport height hero section
- Sticky navbar (top-0)
- 4 main content sections
- Footer

### Navbar (Sticky, Height 64px)

**Background:** `rgba(17, 24, 39, 0.85)` + `backdrop-filter: blur(12px)`  
**Border Bottom:** 1px `rgba(255,255,255,0.06)`

**Left Side:**
- Wordmark: "Stitch" (22px weight 700 `#F9FAFB`) + "Spec" (22px weight 800 `#4F46E5`)
- Left of text: 28×28px rounded square badge `#4F46E5` with Lucide Needle icon

**Right Side (Desktop):**
- Ghost links (14px `#D1D5DB`): "How it works" · "Features" · "For Tailors"
- Primary CTA: "Try it Free →" button 48px height

**Right Side (Mobile):**
- Hamburger menu icon (Lucide Menu 24px)
- Slides open full-screen drawer on click
- Same links + CTA inside drawer

### Hero Section

**Height:** Full viewport (100vh)  
**Background:** `#111827`

**Centered Content (max-width 720px):**

1. **Eyebrow Pill**
   - Background: `#1F2937`
   - Border: 1px `#374151`
   - Text: "AI-Powered Garment Analysis" 12px uppercase `#A78BFA` weight 500
   - Left: Pulsing `#10B981` dot (6px)
   - Animation: Pulse 2s infinite

2. **Display Headline**
   - Desktop: 48px / 800 / -1.5px tracking
   - Mobile: 32px / 800 / -1.5px tracking
   - Line 1: "Turn Any Fashion Image" `#F9FAFB`
   - Line 2: "Into a Tailor-Ready Brief." with gradient `linear-gradient(135deg, #4F46E5, #A78BFA)` + `background-clip: text`

3. **Sub-Headline**
   - 18px / 400 / line-height 1.6 `#D1D5DB`
   - Max-width 520px centered
   - "Upload a design. Get measurements, a body preview, and a production spec — in seconds. Built for tailors and fashion designers."

4. **CTA Row**
   - Flex gap 16px centered
   - Primary Button 56px: "Upload Your Design →"
   - Secondary Button: Lucide PlayCircle icon + "See How It Works"

5. **Trust Row**
   - Flex gap 24px centered
   - Mt-8
   - 3 items: Lucide CheckCircle `#10B981` 16px + text 13px `#9CA3AF`
     - "No account needed"
     - "Results in under 5 seconds"
     - "Export as PDF"

**Hero Visual (Right on Desktop / Below on Mobile):**

- Dark card (Surface 1, radius 20px, elevated indigo glow shadow)
- Mock "Step 3 of 4 — Preview & Analyse" state
- Left: 120×160px indigo-violet gradient dress placeholder (radius 10px)
- Right: 3 measurement rows (Chest 72–76 cm / Waist 64–68 cm / Hip 88–92 cm)
- Bottom: "Generating Tailor Pack..." + indigo progress bar at 60%
- Behind: Blurred radial glow blob 400px `#4F46E5` opacity 0.18

### How It Works Section (py-24)

**Chip:** "Simple. Fast. Accurate." uppercase

**H2:** "From Inspiration to Production Brief"

**4-Step Cards (desktop row / mobile stack):**

Each card (Surface 1, radius 16px, p-6):
- 36×36px gradient indigo-violet step badge with number
- Lucide icon 24px
- H4 title
- 14px description

Steps:
1. UploadCloud — "Upload" — "Drop your fashion image — sketch, photo, or reference."
2. Scan — "Analyse" — "AI detects garment type, silhouette & proportions."
3. User — "Preview" — "See the design on a body avatar. Adjust fit."
4. Download — "Export" — "Download your complete Tailor Pack PDF."

**Connecting Arrows (desktop only):**
- SVG connecting lines 1px `#4B5563` between cards

### Features Section (py-20)

**Alternating Image/Text Layout:**

**Feature 1 — Image Left, Text Right:**
- Badge: "Measurement Estimation"
- H3: "Precision Ranges You Can Trust"
- Body: "StitchSpec estimates shoulder width, chest, waist, hip, sleeve, and garment length — each with confidence indicators so you know how reliable each reading is."
- Visual: Surface 1 card with 4 measurement rows + confidence bars

**Feature 2 — Text Left, Image Right:**
- Badge: "Body Preview"
- H3: "See the Design Before It's Cut"
- Body: "Interactive avatar lets you adjust height, gender, and body shape to visualise how the garment will drape."
- Visual: SVG humanoid outline with indigo-violet garment overlay, 3 control chips (Rotate / Switch Body / Zoom)

**Feature 3 — Image Left, Text Right:**
- Badge: "Tailor Pack PDF"
- H3: "Everything Your Tailor Needs — In One Doc"
- Body: "Auto-generated spec sheet with garment type, measurements, construction notes, fabric suggestions, and your reference image."
- Visual: White mini-PDF card (slight rotation, shadow, dark background)

### Footer (py-12)

**Border Top:** 1px `#4B5563`

**Left:**
- Logo wordmark
- Tagline: "From inspiration image to tailor-ready brief." 14px `#9CA3AF`

**Right (3-Column Link Groups):**
- Product (Features, Pricing, Changelog)
- Resources (Docs, Blog, Community)
- Company (About, Contact, Legal)
- All links: 14px ghost style

**Bottom Row:**
- Left: Copyright "© 2026 StitchSpec" 12px `#9CA3AF`
- Right: "Made for tailors. Built with AI." 12px `#9CA3AF`

---

## Screen 2: Upload (Step 1 of 4)

### Purpose
Accept fashion image, show upload progress, preview before analysis.

### Layout

**Full Screen:** Surface 0 background  
**Centered Content:** Max-width 680px

### Top Bar

**4-Step Progress Indicator:**
- Step 1 "Upload" = ACTIVE (indigo pill)
- Steps 2–4 = Upcoming (muted grey)

### Page Title

- H2: "Upload Your Design" 28px weight 700 `#F9FAFB` centered
- Subtitle: "Drag and drop a fashion image — photo, sketch, or reference." 15px centered `#D1D5DB`
- Mt-6 below progress

### Upload Card (4 States)

#### State 1: Default Empty

- Surface 1, radius 20px, p-40, dashed border 1.5px `#4B5563`
- Card shadow

**Content (flex column centered, gap 16px):**
- 64×64px rounded square `#EEF2FF` with Lucide UploadCloud 32px `#4F46E5`
- H4: "Drop your image here" `#F9FAFB`
- Divider: "or" `#9CA3AF` between 1px `#374151` lines (full width)
- Secondary button: Lucide FolderOpen icon left + "Browse Files"
- Caption: "Accepts JPG, PNG, WEBP · Max 10MB" 12px `#9CA3AF` uppercase

#### State 2: Drag Over Active

- Border: Solid 2px `#4F46E5`
- Background: `rgba(79, 70, 229, 0.06)`
- Scale: `1.01`
- Icon drop-shadow: `#4F46E5`
- Text: "Release to upload"
- Transition: `250ms cubic-bezier(0.4,0,0.2,1)`

#### State 3: File Selected / Preview

- Layout changes to flex row (image left, info right)
- **Left:** 120×150px thumbnail radius 12px `object-fit: cover` with gradient placeholder
  - Top-right: 28px Surface 2 button with Lucide X (hover: red)
- **Right Column (gap 8px):**
  - Filename: "design-ref.jpg" 14px `#F9FAFB` weight 500
  - File size: "2.4 MB" 12px `#9CA3AF` uppercase
  - Status pill: `#10B981` dot + "Ready to Analyse" bg `#D1FAE5` text `#065F46` 12px weight 600 radius 999px
  - "Replace image" ghost link 12px `#A78BFA` → hover `#6366F1`
- **Below (full width):**
  - Primary CTA: 56px "Analyse This Design →" full-width radius 10px glow shadow

#### State 4: Uploading

- Same preview layout but CTA replaced by:
  - Animated indigo progress bar (height 4px, radius pill, 65% filled)
  - Shimmer animation on fill
  - Label: "Uploading... 65%" 12px `#9CA3AF`
  - Spinning Lucide Loader2 icon left, indigo, CSS spin animation

### State Selector (Demo Only)

4 pills above card: "Empty" / "Drag Over" / "Selected" / "Uploading"

Clicking switches displayed state (for design reference).

### Format Tips Row (mt-8)

3 tip cards in horizontal row (gap 12px, scroll on mobile):

Each card (Surface 1, radius 12px, p-16, flex column gap 8px):
- Lucide icon 20px `#4F46E5`
- Bold title 14px `#F9FAFB`
- Description 13px `#D1D5DB`

Tips:
1. CheckCircle — "Best Results" — "Use clear, well-lit reference photos for highest accuracy"
2. Image — "Supported Formats" — "JPG, PNG, and WEBP — up to 10MB per image"
3. Zap — "Image Quality" — "Higher resolution images produce better measurement estimates"

---

## Screen 3: Results Dashboard (Step 3 of 4)

### Purpose
Display analysis results: avatar preview, measurements, suggestions, export prep.

### Layout Structure

**Desktop (1200px+):** 3-column grid
- Left Sidebar: 260px (Your Design + Quick Actions)
- Center: 1fr (Avatar Preview + Measurements)
- Right Panel: 280px (Suggestions + Notes + Fabrics)

**Tablet (768px–1199px):** 2-column
- Sidebar → Drawer (slide-in)
- Center + Right Panel

**Mobile (<768px):** Single column stacked

### Sticky Top Bar (Height 64px)

**Background:** `rgba(17, 24, 39, 0.92)` + `backdrop-filter: blur(12px)`  
**Border Bottom:** 1px `#4B5563`  
**Z-index:** 50

**Left Side:**
- Lucide ArrowLeft button (40×40 Surface 2 bg radius 10px)
- Text: "Results" 20px weight 600 `#F9FAFB`
- Gap 12px

**Center:**
4-step progress pill bar:
- "Upload" bg `#10B981` + Lucide Check ✓
- "Analyse" bg `#10B981` + Lucide Check ✓
- "Preview" bg `#4F46E5` text white (ACTIVE)
- "Export" bg `#374151` text `#9CA3AF`
- Connector lines: 1px `#4B5563`

**Right Side:**
- Primary button: Lucide Download icon left + "Download Tailor Pack" 44px height px-5
- Glow shadow
- Badge: "Ready" emerald pill (10px bg `#10B981` text white) absolute top-right

### Left Sidebar (Surface 1)

**Border Right:** 1px `#4B5563`  
**Padding:** 24px  
**Gap:** 24px  
**Full Height**

**YOUR DESIGN Section:**

- Label: "YOUR DESIGN" 11px `#9CA3AF` uppercase weight 500 mb-3
- Image placeholder: Indigo-violet gradient, aspect-ratio 3/4, radius 12px, full width
  - Bottom-left badge inside: "✦ AI Analysed" 11px bg `rgba(17,24,39,0.85)` text `#A78BFA` px-3 py-1 radius 999px
- Below image: Flex row gap 2 wrap
  - Pill: "#Dress" bg `#EEF2FF` text `#4F46E5` 12px weight 600 radius 999px px-3 py-1
  - Pill: "#Formal" (same style)

**GARMENT INFO Section (mt-4):**

- Row: Lucide Shirt 16px `#4F46E5` + "Bodycon Dress" 14px weight 600 `#F9FAFB` + emerald pill "98% match" bg `#D1FAE5` text `#065F46` 11px
- "Fitted · A-line · Midi" 13px `#9CA3AF` mt-1
- Tag row: ["Formal"] ["Sleeveless"] ["Structured"]
  - Each: bg `#374151` text `#D1D5DB` 11px radius 999px px-3 py-1 gap 2

**QUICK ACTIONS (mt-6):**

- Label: "QUICK ACTIONS" 11px `#9CA3AF` uppercase mb-2
- 4 rows (flex items-center gap 3, py-2.5, bg transparent hover:`#374151`, radius 8px, transition 200ms):
  1. Lucide RefreshCw 16px `#A78BFA` + "Rotate Avatar" 13px `#D1D5DB`
  2. Lucide User 16px `#A78BFA` + "Switch Body Type" 13px `#D1D5DB`
  3. Lucide Sliders 16px `#A78BFA` + "Adjust Measurements" 13px `#D1D5DB`
  4. Lucide Upload 16px `#A78BFA` + "Replace Image" 13px `#D1D5DB`

### Center Column

**AVATAR PREVIEW PANEL (Surface 1, radius 20px, overflow hidden, min-height 500px, mb-4):**

- Background: Subtle CSS grid pattern
  ```css
  background-image: 
    repeating-linear-gradient(0deg, rgba(59, 130, 246, 0.03) 0px, rgba(59, 130, 246, 0.03) 1px, transparent 1px, transparent 24px),
    repeating-linear-gradient(90deg, rgba(59, 130, 246, 0.03) 0px, rgba(59, 130, 246, 0.03) 1px, transparent 1px, transparent 24px);
  ```

- **Center Content:** SVG humanoid avatar (simple outline)
  - Head: Circle (stroke `#4B5563`, `strokeWidth: 1.5`, fill none)
  - Torso: Rectangle (proportional)
  - Arms & Legs: Rounded rectangles
  - Center positioned

- **Garment Overlay:** Abstract dress silhouette SVG (fitted bodice + flared skirt)
  - Fill: `linear-gradient(135deg, rgba(79,70,229,0.5), rgba(167,139,250,0.4))`
  - No stroke
  - Positioned over avatar torso

- **Top-Left Chip (absolute):**
  - Lucide Layers 12px `#A78BFA` + "3D Preview" 11px `#D1D5DB`
  - bg `rgba(55,65,81,0.9)` backdrop-blur rounded-full px-3 py-1.5

- **Bottom Control Bar (absolute bottom-0, full-width):**
  - bg `rgba(17,24,39,0.88)` backdrop-blur px-4 py-3 flex items-center gap 2
  - Icon buttons: RefreshCw / ZoomIn / ZoomOut (40×40 Surface 2 bg radius 10px)
  - Divider: 1px `#4B5563` h-6
  - Segmented toggle (3 options: Female | Male | Neutral)
    - Active: bg `#4F46E5` text white
    - Inactive: bg transparent text `#9CA3AF`
    - Overall: pill bg Surface 2 p-1 radius 999px
  - Divider
  - Dropdown pill: "Height: 5'6"" bg `#374151` text `#D1D5DB` 13px Lucide ChevronDown right

**MEASUREMENT TABLE CARD (Surface 1, radius 16px, p-6, shadow, mt-4):**

- Header: H4 "Estimated Measurements" `#F9FAFB` weight 600 + "How are these calculated?" ghost link 12px `#4F46E5` ml-auto

- **6 Measurement Rows (each flex row items-center py-3 border-bottom 1px `#374151`):**
  - Left: label 14px `#D1D5DB` weight 500 (min-width 140px)
  - Center: range value "86 – 90 cm" 18px weight 700 `#F9FAFB`
  - Right: confidence pill

- **Below each row:** Progress bar (height 3px, radius pill, bg `#374151`, colored fill per confidence)

- **Measurements:**
  1. Shoulder Width · 38–40 cm · High (85% fill `#10B981`)
  2. Chest · 86–90 cm · High (85% fill)
  3. Waist · 68–72 cm · Medium (55% fill `#F59E0B`)
  4. Hip · 92–96 cm · High (85% fill)
  5. Sleeve Length · 58–62 cm · Medium (55% fill)
  6. Garment Length · 90–95 cm · Low (30% fill `#EF4444`)
     - Add warning note below: "⚠ Estimated from proportions only" 11px `#F59E0B`

- **Callout (mt-4):**
  - bg `#EEF2FF` border-left 3px solid `#4F46E5` radius 8px px-4 py-3
  - Lucide Info 14px `#4F46E5` inline
  - Text: "These measurements are AI-estimated ranges. Always confirm with the client's actual body measurements before cutting fabric." 13px `#4F46E5` opacity 0.9

### Right Panel (flex column gap 4)

**DESIGN SUGGESTIONS CARD (Surface 1, radius 16px, p-5):**

- Header: "RELATED STYLES" 11px `#9CA3AF` uppercase + "Powered by AI" 10px bg `#374151` text `#A78BFA` px-2 py-0.5 radius 999px ml-auto
- H4: "You might also try" `#F9FAFB` weight 600 mt-1 mb-3

- **3 Suggestion Cards (flex column gap 3, each Surface 2 radius 12px p-3 flex row gap 3 hover:`#4B5563` transition 200ms):**
  - Thumbnail: 56×72px radius 8px gradient placeholder
  - Right column:
    - Title: 13px weight 600 `#F9FAFB`
    - Tags: ["V-Neck"] ["Cap Sleeve"] bg `#4B5563` text `#9CA3AF` 10px px-2 radius 999px gap 1 mt-1
    - "Apply" ghost link 11px `#A78BFA` → hover `#6366F1` mt-1.5 Lucide ChevronRight 12px

- **Suggestions:**
  1. "Open-Back Midi Dress" — "V-Neck" "Cap Sleeve"
  2. "Wrap Bodycon Dress" — "Deep-V" "Sleeveless"
  3. "Structured Shift Dress" — "Square Neck" "3/4 Sleeve"

- "See 12 more variations →" ghost link 12px `#4F46E5` Lucide ArrowRight 12px mt-3 flex items-center gap 1

**CONSTRUCTION NOTES CARD (Surface 1, radius 16px, p-5):**

- H4: "Construction Notes" `#F9FAFB` weight 600 mb-3
- **4 Rows (flex items-start gap 3 py-2.5 border-bottom 1px `#374151`):**
  1. Lucide Scissors 14px `#9CA3AF` + "Lined bodice recommended for structure" 13px `#D1D5DB`
  2. Lucide Layers 14px `#9CA3AF` + "Use stretch stitch on fitted panels" 13px `#D1D5DB`
  3. Lucide Layers 14px `#9CA3AF` + "Interfacing on neckline and zipper panel" 13px `#D1D5DB`
  4. Lucide Ruler 14px `#9CA3AF` + "Allow 1.5cm seam allowance throughout" 13px `#D1D5DB`

**FABRIC RECOMMENDATIONS CARD (Surface 1, radius 16px, p-5):**

- H4: "Fabric Suggestions" `#F9FAFB` weight 600 mb-3
- Fabric chips row (flex gap 2 flex-wrap): each bg `#374151` text `#D1D5DB` 13px radius 999px px-3 py-1.5 border 1px `#4B5563`
  - "Crepe" · "Jersey" · "Satin"
- "Fabric weight: Medium (150–200gsm)" 12px `#9CA3AF` mt-3

---

## Screen 4: Export / Download (Step 4 of 4)

### Purpose
Celebrate completion, allow download, show PDF preview.

### Layout

**Desktop (1024px+):** Two-column centered (left PDF, right download panel) gap 48px, max-width 1000px  
**Mobile:** Single column (PDF first, panel below)

### 4-Step Progress Bar (Top)

**All 4 Steps Complete:**
- ALL bg `#10B981` text white + Lucide Check ✓
- "Upload" ✓ · "Analyse" ✓ · "Preview" ✓ · "Export" ✓ (current)
- Connector lines: all `#10B981`

### Success Header (Centered, mb-12)

**Success Icon:**
- 72×72px rounded-2xl
- bg `linear-gradient(135deg, #10B981, #059669)`
- Flex items-center justify-center
- Lucide FileCheck 32px white inside

**Animation:**
- CSS keyframe on mount: `scale(0.5) → scale(1.05) → scale(1)` + `opacity 0 → 1` over 400ms `ease-out`

**H2:** "Your Tailor Pack is Ready!"
- Gradient text: `linear-gradient(135deg, #4F46E5, #A78BFA)` with `background-clip: text`
- 28px weight 700 mt-4

**Subtitle:** "A complete production brief has been generated from your design."
- 16px `#D1D5DB` mt-2

### Left — PDF Preview

**Outer Wrapper (relative, w-full, flex items-center justify-center):**

**Shadow Papers (absolute, behind main card):**
- Paper 1: white bg radius 16px rotate(-3deg) scale(0.97) opacity 0.3
- Paper 2: rotate(-1.5deg) scale(0.985) opacity 0.15

**Main PDF Card (bg white, radius 16px, shadow `0 20px 60px rgba(0,0,0,0.55)`, p-8):**
- Desktop: rotate(-0.5deg), hover rotate(0deg) translateY(-4px) transition 300ms
- Mobile: No rotation, max-height 500px
- Z-index 10

**ALL TEXT INSIDE PDF IS DARK (#111827 or #374151):**

**PDF Header Row (flex justify-between items-start mb-4):**
- Left: "Stitch" 16px bold `#111827` + "Spec" 16px bold `#4F46E5`
- Right: "TAILOR PRODUCTION BRIEF" 9px uppercase tracking-widest `#4F46E5` weight 600
- Below: Horizontal rule 1px `#E5E7EB` mb-4

**Garment Title Section (flex justify-between items-start mb-4):**
- Left:
  - "Bodycon Dress" 22px weight 700 `#111827`
  - "Formal · Midi · Sleeveless" 12px `#6B7280` mt-1
- Right: 72×92px reference image thumbnail (indigo-violet gradient, radius 8px)

**Measurement Table (mb-4):**
- Header: bg `#F9FAFB` text 10px `#6B7280` uppercase weight 600
- Columns: MEASUREMENT · MIN · MAX · CONFIDENCE
- 3 visible rows (bg alternating white/`#FAFAFA`, border-bottom 1px `#F3F4F6`):
  1. Chest · 86 cm · 90 cm · High ● (green dot)
  2. Waist · 68 cm · 72 cm · Medium ● (amber dot)
  3. Hip · 92 cm · 96 cm · High ● (green dot)

**Construction Notes (mb-4):**
- "Construction Notes" 11px uppercase `#6B7280` weight 600 mb-2
- 3 bullet items 12px `#374151`:
  - "• Lined bodice recommended for structure"
  - "• Use stretch stitch on fitted panels"
  - "• Allow 1.5cm seam allowance throughout"

**Fabric Row:**
- "Recommended Fabrics:" 11px `#6B7280` uppercase
- "Crepe · Jersey · Satin" 12px `#374151` inline

**PDF Footer (border-top 1px `#F3F4F6`, mt-4 pt-3, flex justify-between):**
- Left: "Generated by StitchSpec" 10px `#9CA3AF`
- Center: "stitchspec.app" 10px `#4F46E5`
- Right: Today's date 10px `#9CA3AF`

### Right — Download Panel (Surface 1, radius 20px, p-8)

**H3:** "Download Your Brief" `#F9FAFB` weight 700 mb-2  
**Subtitle:** "Ready to share with your tailor or save for production." 14px `#D1D5DB` mb-6

**PRIMARY DOWNLOAD BUTTON (full width, height 56px, bg `#4F46E5` → hover `#6366F1`, radius 10px, shadow glow, font 15px/600):**
- Lucide Download 20px left
- "Download Tailor Pack PDF"
- Below: "2.4 MB · PDF format · Includes all measurements & notes" 12px `#9CA3AF` text-center mt-2

**DIVIDER (mt-5 mb-5):**
- Flex row gap 3 items-center
- 1px `#374151` line · "or" 12px `#9CA3AF` · 1px `#374151` line

**SECONDARY BUTTONS ROW (flex gap 3):**
- Button 1 (flex-1): Lucide Link2 16px left + "Copy Link" height 44px radius 10px border 1.5px `#374151`
- Button 2 (flex-1): Lucide Printer 16px left + "Print Brief" (same style)

**PACK CONTENTS CHECKLIST (Surface 2, radius 12px, p-4, mt-6):**

- "WHAT'S INCLUDED" 11px `#9CA3AF` uppercase weight 500 mb-3
- **7 Rows (flex gap 3 items-center py-2 border-bottom 1px `#4B5563` last:border-0):**
  1. Lucide Check 14px `#10B981` + "Detected garment type & category" 13px `#D1D5DB`
  2. Lucide Check 14px `#10B981` + "Measurement estimates with confidence" 13px `#D1D5DB`
  3. Lucide Check 14px `#10B981` + "Silhouette & construction notes" 13px `#D1D5DB`
  4. Lucide Check 14px `#10B981` + "Fabric recommendations" 13px `#D1D5DB`
  5. Lucide Check 14px `#10B981` + "Body model preview reference" 13px `#D1D5DB`
  6. Lucide Check 14px `#10B981` + "Original reference image" 13px `#D1D5DB`
  7. Lucide Check 14px `#10B981` + "Manual adjustment notes" 13px `#D1D5DB`

**START OVER ROW (flex justify-between items-center mt-6):**
- Left: Lucide ArrowLeft 14px + "Start a new design" 13px `#9CA3AF` hover:`#F9FAFB` transition 200ms ghost
- Right: Lucide MessageSquare 14px + "Send feedback" 13px `#A78BFA` hover:`#6366F1` ghost

### Confetti Animation

**CSS-only animation fires once on component mount:**

- 25 absolute-positioned confetti pieces scattered across screen
- Each: width/height random 6–10px
- Shapes: Alternating squares (border-radius 0) and circles (border-radius 50%)
- Colors from: `#4F46E5` / `#A78BFA` / `#10B981` / `#F59E0B` / `#F9FAFB`
- Start: Random x across screen, y -20px (above viewport)
- Animation: Falls from top to ~80vh with random rotation 0→360deg
- Duration: 0.8s–1.6s random `ease-in`
- Delay: 0–0.4s random (stagger)
- Opacity: 1 → 0 at 80% to 100%
- Pointer events: none
- Z-index: 100

---

## Screen 5: UI Component Library Sheet

### Purpose
Design reference page showcasing all StitchSpec UI components and states.

### Layout

**Page Background:** Surface 0 (`#111827`)  
**Max-width:** 1200px centered  
**Padding:** px-6 py-12

### Page Header

- Chip: "StitchSpec" 13px `#A78BFA` uppercase weight 600 tracking-widest mb-2
- H1: "UI Component Library" 32px weight 800 `#F9FAFB` letter-spacing -0.8px
- Subtitle: "Design system reference — all components, all states." 16px `#9CA3AF` mt-2
- Divider: 1px `#374151` mt-8 mb-12

### Section Structure

Each section wrapped in Surface 1 card (radius 16px, p-6 md:p-8, mb-8):

- **Section Label:** ALL-CAPS 11px `#9CA3AF` weight 500 tracking-wider mb-6
- **Components inside:** gap 16px min

---

### Section 1: BUTTONS

**Label:** "BUTTONS"

**Row 1 — Primary Button (4 States, flex row gap 4 flex-wrap):**

1. **Default:** bg `#4F46E5`, height 48px px-6 radius 10px 15px/600 `#F9FAFB` shadow glow
   - Label below: "Primary Default"

2. **Hover:** bg `#6366F1` (same styling)
   - Label: "Primary Hover"

3. **Loading:** Replace text with Lucide Loader2 spin 18px + "Processing..."
   - Label: "Primary Loading"

4. **Disabled:** bg `#374151` text `#6B7280` cursor-not-allowed no shadow
   - Label: "Primary Disabled"

**Row 2 — Secondary Button (3 States, flex row gap 4 flex-wrap):**

1. **Default:** transparent bg border 1.5px `#4B5563` text `#F9FAFB`
   - Label: "Secondary"

2. **Hover:** bg `#1F2937` border `#4B5563`
   - Label: "Secondary Hover"

3. **Disabled:** opacity 0.4 cursor-not-allowed
   - Label: "Secondary Disabled"

**Row 3 — Other Variants (flex row gap 4 flex-wrap):**

1. Ghost: no bg no border text `#A78BFA` hover:`#6366F1`
   - "Ghost Button"

2. Danger: bg `#EF4444` hover:`#DC2626` text white radius 10px height 48px px-6
   - "Danger"

3. Icon Button: 40×40px bg `#374151` radius 10px hover:`#4B5563` Lucide Download 20px `#D1D5DB` center
   - "Icon Button"

4. Small: height 36px px-4 12px/600 bg `#4F46E5` radius 8px
   - "Small CTA"

---

### Section 2: FORM INPUTS

**Label:** "FORM INPUTS"

**2-Column Grid (desktop), single column (mobile), gap 16px:**

1. **Text Input — Default:**
   - Label: "Design Name" 13px `#D1D5DB` weight 500 mb-2
   - Input: bg `#1F2937` border 1.5px `#374151` radius 12px height 48px px-4 text 15px `#F9FAFB` placeholder `#6B7280`
   - State label: "Default"

2. **Text Input — Focused:**
   - Same but border `#4F46E5` shadow `0 0 0 3px rgba(79, 70, 229, 0.2)`
   - State label: "Focused"

3. **Text Input — Error:**
   - Border `#EF4444` shadow `0 0 0 3px rgba(239, 68, 68, 0.15)`
   - Below: Lucide AlertCircle 12px `#EF4444` + "This field is required" 12px `#EF4444`
   - State label: "Error"

4. **Text Input — Disabled:**
   - bg `#1F2937` opacity 0.5 cursor-not-allowed text `#6B7280`
   - State label: "Disabled"

5. **File Upload Input:**
   - bg `#1F2937` border 1.5px dashed `#4B5563` radius 12px height 80px flex items-center justify-center gap 3
   - Lucide UploadCloud 20px `#4F46E5` + "Drop image or browse" 14px `#9CA3AF`
   - Label: "File Upload"

---

### Section 3: CONFIDENCE INDICATORS

**Label:** "CONFIDENCE INDICATORS"

**3 Columns (High / Medium / Low) showing:**

1. **Confidence Pill + Bar:**
   - **High:** pill bg `#D1FAE5` text `#065F46` 12px weight 600 px-3 py-1 radius 999px · bar 85% fill `#10B981`
   - **Medium:** pill bg `#FEF3C7` text `#92400E` · bar 55% fill `#F59E0B`
   - **Low:** pill bg `#FEE2E2` text `#991B1B` · bar 30% fill `#EF4444`

2. **Full Measurement Row Component:**
   - Flex items-center py-3 border-bottom 1px `#374151`
   - Label 14px `#D1D5DB` "Chest" (min-w 120px)
   - Value "86 – 90 cm" 18px weight 700 `#F9FAFB` flex-1
   - Confidence pill right
   - Below row: confidence bar (height 3px)

---

### Section 4: CARDS

**Label:** "CARDS"

**2-Column Grid:**

1. **Result Card:**
   - Surface 1, radius 16px, p-6, shadow
   - Chip: "Garment Detected" 11px `#A78BFA` uppercase mb-3
   - "Bodycon Dress" H3 weight 600 `#F9FAFB`
   - "Fitted · A-line · Midi" 14px `#9CA3AF` mt-1
   - "98% confidence" emerald pill mt-3

2. **Suggestion Card:**
   - Surface 2, radius 12px, p-3, flex row gap 3
   - Thumbnail: 56×72px radius 8px indigo-violet gradient
   - Right: Title 13px weight 600 `#F9FAFB` · ["V-Neck"]["Cap Sleeve"] pills 10px `#9CA3AF` · "Apply →" ghost 11px `#A78BFA`

3. **Tip Card:**
   - Surface 1, radius 12px, p-5, flex col gap 3
   - Lucide Zap 20px `#4F46E5`
   - "Image Quality" 14px weight 600 `#F9FAFB`
   - "Higher resolution images produce better measurement estimates." 13px `#9CA3AF`

4. **Glass Card:**
   - bg `rgba(31, 41, 55, 0.7)` backdrop-blur-md
   - border 1px `rgba(255,255,255,0.08)`
   - radius 16px p-6
   - "Glass Panel" H4 `#F9FAFB` + "Used for floating overlays and modals" 14px `#9CA3AF`

---

### Section 5: 4-STEP PROGRESS INDICATOR

**Label:** "STEP PROGRESS INDICATOR"

**Show 4 Rows (one per "current step" state):**

**Row 1 — Step 1 Active (Upload):**
- "Upload" = indigo pill (active)
- "Analyse" "Preview" "Export" = muted grey

**Row 2 — Step 2 Active (Analyse):**
- "Upload" = emerald + check ✓
- "Analyse" = indigo (active)
- rest muted

**Row 3 — Step 3 Active (Preview):**
- "Upload" + "Analyse" = emerald + check ✓
- "Preview" = indigo (active)
- "Export" muted

**Row 4 — All Complete:**
- All 4 = emerald + check ✓

**Pill Styling:**
- Height: 32px px-5 rounded-full 13px weight 600
- Active: bg `#4F46E5` text white
- Completed: bg `#10B981` text white + Lucide Check 14px
- Upcoming: bg `#374151` text `#9CA3AF`

**Between Pills:** 32px connector line 1px `#4B5563` (or `#10B981` if completed)

---

### Section 6: STATUS BADGES & TAGS

**Label:** "BADGES & TAGS"

**Flex row flex-wrap gap 3:**

1. Garment Tag: bg `#EEF2FF` text `#4F46E5` 12px weight 600 px-3 py-1 radius 999px — "#Dress"
2. Confidence High: bg `#D1FAE5` text `#065F46` — "High"
3. Confidence Medium: bg `#FEF3C7` text `#92400E` — "Medium"
4. Confidence Low: bg `#FEE2E2` text `#991B1B` — "Low"
5. AI Badge: bg `linear-gradient(135deg, #4F46E5, #A78BFA)` text white — "✦ AI Generated" 11px weight 600 px-3 py-1 radius 999px
6. Ready Badge: bg `#D1FAE5` text `#065F46` + Lucide CheckCircle 12px left — "Ready"
7. Live "Scanning..." Badge: bg `#1F2937` border 1px `#374151` text `#A78BFA` 11px uppercase + pulsing 6px dot `#4F46E5` left — px-3 py-1.5 radius 999px

---

### Section 7: LOADING & SKELETON STATES

**Label:** "LOADING & SKELETON STATES"

**2-Column Grid:**

1. **Skeleton Card:**
   - Surface 1, radius 16px, p-6
   - 4 skeleton lines (bg `#374151` radius 4px shimmer):
     - Line 1: h-5 w-3/4 mb-3
     - Line 2: h-4 w-full mb-2
     - Line 3: h-4 w-5/6 mb-2
     - Line 4: h-8 w-1/3 mt-4
   - Shimmer animation: 1.5s infinite

2. **Processing Step List:**
   - Surface 1, radius 16px, p-6
   - 3 rows:
     1. SVG spinner (indigo, spin animation) + "Classifying garment..." 14px `#F9FAFB` + "Running model" 12px `#9CA3AF` — IN PROGRESS
     2. Lucide CheckCircle `#10B981` + "Image uploaded" 14px `#D1D5DB` + "0.3s" 12px `#9CA3AF` — DONE
     3. Lucide Circle `#4B5563` opacity 0.5 + "Estimating measurements" 14px `#6B7280` — PENDING
   - 1px `#374151` dividers between rows

3. **Upload Progress Bar:**
   - bg `#374151` h-1.5 radius pill full-width
   - Indigo fill `#4F46E5` at 65%
   - Shimmer animation on fill
   - Below: "Uploading... 65%" 12px `#9CA3AF` flex justify-between with filename left

---

### Section 8: ALERTS & CALLOUTS

**Label:** "ALERTS & CALLOUTS"

**3 Callout Rows (flex column gap 3):**

1. **Info:**
   - border-left 3px solid `#4F46E5` bg `#EEF2FF` radius 8px px-4 py-3
   - Lucide Info 14px `#4F46E5` inline mr-2
   - "AI-estimated ranges. Confirm with actual body measurements before cutting fabric." 13px `#4F46E5`

2. **Warning:**
   - border-left 3px solid `#F59E0B` bg `#FEF3C7` radius 8px px-4 py-3
   - Lucide AlertTriangle 14px `#92400E` inline mr-2
   - "Garment length estimated from proportions only — verify manually." 13px `#92400E`

3. **Success:**
   - border-left 3px solid `#10B981` bg `#D1FAE5` radius 8px px-4 py-3
   - Lucide CheckCircle 14px `#065F46` inline mr-2
   - "Tailor Pack generated successfully. Ready to download." 13px `#065F46`

---

### Section 9: TYPOGRAPHY SCALE

**Label:** "TYPOGRAPHY SCALE"

**Single Column, gap 6 between rows. Each row shows text sample + muted label below.**

1. **Display:** "Turn Any Fashion Image" 48px weight 800 `#F9FAFB` letter-spacing -1.5px
   - Label: "Display · 48px · Weight 800 · -1.5px tracking"

2. **H1:** "StitchSpec Results" 32px weight 700 `#F9FAFB` letter-spacing -0.8px
   - Label: "H1 · 32px · Weight 700 · -0.8px tracking"

3. **H2:** "Estimated Measurements" 24px weight 700 `#F9FAFB` letter-spacing -0.5px
   - Label: "H2 · 24px · Weight 700"

4. **H3:** "Bodycon Dress Detected" 20px weight 600 `#F9FAFB`
   - Label: "H3 · 20px · Weight 600"

5. **H4:** "Construction Notes" 18px weight 600 `#F9FAFB`
   - Label: "H4 · 18px · Weight 600"

6. **Body Large:** "Upload a design. Get measurements, a body preview, and a production spec — in seconds." 16px weight 400 `#D1D5DB` line-height 1.7
   - Label: "Body Large · 16px · Weight 400 · Line-height 1.7"

7. **Body Small:** "These measurements are AI-estimated ranges." 14px weight 400 `#D1D5DB` line-height 1.6
   - Label: "Body Small · 14px · Weight 400"

8. **Caption:** "GARMENT DETECTED · 98% CONFIDENCE" 12px weight 500 `#9CA3AF` letter-spacing 0.3px uppercase
   - Label: "Caption · 12px · Weight 500 · Uppercase · 0.3px tracking"

**Divider 1px `#374151` between each type row.**

---

# Global Guidelines

This section ensures consistency across all StitchSpec screens and defines how to handle common design patterns.

## Iconography

### Icon Library
- **Only library:** Lucide React
- **Never use:** Emojis, Font Awesome, Material icons, or custom SVG icons (except where specifically noted, like the StitchSpec logo)

### Icon Sizing Standards

| Context | Size | Stroke | Usage |
|---------|------|--------|-------|
| UI Label | 16px | 1.5px | Next to small text, form icons |
| Default | 20px | 1.5px | Most button/nav icons |
| Large | 24px | 1.5px | Hero buttons, CTAs, section headers |
| Display | 32px | 1.5px | Success/error animations, large badges |

### Icon Color Rules

- Icons inherit text color by default
- For secondary icons (non-interactive), use `text-muted` (`#9CA3AF`)
- For actionable icons (buttons), use button's text color
- For status icons:
  - Success: `#10B981` (Accent)
  - Warning: `#F59E0B` (Warning)
  - Error: `#EF4444` (Error)
  - Info: `#4F46E5` (Primary)

### Icon Alignment

Always center icons vertically and horizontally within their container:

```jsx
<div className="flex items-center justify-center w-10 h-10">
  <Icon strokeWidth={1.5} />
</div>
```

---

## Gradients

### Gradient Usage Rules

✅ **Allowed Gradients:**
- Primary → Secondary (indigo to violet): `linear-gradient(135deg, #4F46E5, #A78BFA)`
- Accent variations (emerald): `linear-gradient(135deg, #10B981, #059669)`
- Subtle overlays on dark backgrounds only

❌ **Forbidden Patterns:**
- No white/light gradients (use solid colors instead)
- No temperature-mixing (orange-to-blue, red-to-green, etc.)
- No more than 2–3 color stops per gradient
- No gradients on body text or small UI elements

### Standard Gradients

| Use Case | Gradient | Context |
|----------|----------|---------|
| Hero Title | `linear-gradient(135deg, #4F46E5, #A78BFA)` | Display heading with `background-clip: text` |
| Success Animation | `linear-gradient(135deg, #10B981, #059669)` | Success icon background |
| AI Badge | `linear-gradient(135deg, #4F46E5, #A78BFA)` | "AI Generated" badge background |
| Card Overlay | `linear-gradient(135deg, rgba(79,70,229,0.5), rgba(167,139,250,0.4))` | Garment silhouette on avatar |
| Image Placeholder | Various indigo/violet gradients | Mock images in design mockups |

---

## Shadows

### Shadow Hierarchy

| Level | Shadow | Usage |
|-------|--------|-------|
| Default Card | `0 4px 24px rgba(0,0,0,0.35)` | Cards, panels, standard containers |
| Elevated | `0 8px 48px rgba(79,70,229,0.15)` | Floating panels, modals, emphasis |
| Button Glow | `0 4px 20px rgba(79,70,229,0.4)` | Primary buttons, CTAs, focus rings |
| Mobile Reduced | `0 2px 8px rgba(0,0,0,0.15)` | Mobile only (performance) |
| None | No shadow | Inputs, small components, flat UI |

### Shadow Application Rules

- **Desktop:** Use full shadows as defined above
- **Mobile (<768px):** Reduce to mobile-reduced shadow for performance
- **Hover states:** Increase shadow slightly (e.g., card shadow → elevated shadow)
- **Disabled states:** No shadow
- **Stacked cards:** Stack papers with increasing shadow to show depth

---

## Empty States

### Empty State Pattern

When a section has no content to display:

1. **Container:** Surface 1 card with standard radius/padding
2. **Icon:** Lucide icon 48px in muted color (`#9CA3AF`) centered
3. **Title:** H4 `#D1D5DB` centered
4. **Description:** Body 14px `#9CA3AF` centered, max-width 400px
5. **CTA:** Optional secondary button if action is available

### Empty State Examples

**No Suggestions Yet:**
```
Icon: Lucide Sparkles 48px #9CA3AF
Title: "No related styles"
Description: "Upload a different design to see suggestions"
Button: "Try another design"
```

**No Results:**
```
Icon: Lucide Search 48px #9CA3AF
Title: "No results found"
Description: "Try adjusting your criteria"
Button: Optional
```

---

## Error States

### Error State Pattern

**Input with Error:**
- Border: 1.5px `#EF4444`
- Shadow: `0 0 0 3px rgba(239, 68, 68, 0.15)`
- Message below: Lucide AlertCircle 12px `#EF4444` + error text 12px `#EF4444`

**Error Alert:**
- Use Error Callout (border-left, bg `#FEE2E2`, icon, text)
- Icon: Lucide AlertCircle `#EF4444`
- Clear message: "What went wrong" + "How to fix it"

**Upload Error:**
- Show error callout above upload card
- Offer "Try again" button
- Suggestion for file format/size if applicable

### Error Recovery

Always provide:
- Clear explanation of the error
- Actionable next step (retry, adjust, contact support)
- Status indicator showing recovery process

---

## Disabled States

### Disabled Component Pattern

**Visual Indicators:**
- `opacity: 0.5` for disabled elements
- `cursor: not-allowed`
- Text color: `#6B7280` (`Text Disabled`)
- No shadow or hover effects
- No interactive feedback

**Disabled Button:**
```css
background-color: #374151;
color: #6B7280;
cursor: not-allowed;
pointer-events: none;
box-shadow: none;
```

**Disabled Input:**
```css
background-color: #1F2937;
opacity: 0.5;
cursor: not-allowed;
pointer-events: none;
```

---

## Cross-Screen Consistency

### Navigation Patterns

#### Breadcrumb Navigation (Results Dashboard)

```
← Results | Progress Bar | Download Button
```

- Back button (40×40) always top-left
- Progress clearly visible center
- Primary action (download) always top-right

#### Step Navigation (Upload → Export flow)

4-step progress bar consistent across all workflow screens:

- **Position:** Top (sticky on results)
- **Style:** Pill badges with connectors
- **States:** Completed (emerald + check) → Active (indigo) → Upcoming (muted)

### Layout Consistency Rules

| Breakpoint | Layout | Sidebar | Max Width |
|-----------|--------|---------|-----------|
| Mobile <768px | Single column | Hidden drawer | 100% (px-4) |
| Tablet 768–1199px | 2 column | Drawer | 100% (px-6) |
| Desktop ≥1200px | 3 column | Fixed 260px | 1280px centered |

### Spacing Consistency

- **Vertical sections:** 48px (py-24) desktop, 32px (py-16) mobile
- **Card padding:** 32px (p-8) desktop, 24px (p-6) mobile
- **Gaps between components:** 16px (gap-4) standard, 24px (gap-6) large

### Typography Consistency

- **Page titles:** H1 (32px / 700)
- **Section headers:** H2 (24px / 700)
- **Subsection titles:** H3 (20px / 600)
- **Component labels:** H4 (18px / 600) or Label (12px / 500 uppercase)
- **Body copy:** 16px / 400 with 1.7 line-height
- **Secondary text:** 14px / 400 with 1.6 line-height

### Color Consistency Rules

- **Primary actions:** Always `#4F46E5` (never use Secondary or Accent for main CTAs)
- **Success indicators:** Always `#10B981` (never mix with other greens)
- **Warnings:** Always `#F59E0B` (never use orange variants)
- **Errors:** Always `#EF4444` (never use red variants)
- **Backgrounds:** Always Surface 0/1/2 (no custom grays)
- **Text on dark:** Always Text Primary/Secondary/Muted (no arbitrary grays)

### Interaction Consistency

- **Button transition:** All buttons `0.2s ease`
- **Hover effect:** All hoverable elements translate slightly + shadow change
- **Active state:** All pressable elements `scale(0.97)`
- **Focus ring:** `0 0 0 3px rgba(79, 70, 229, 0.2)` on inputs
- **Loading spinner:** CSS spin `1s linear infinite`

### Animation Consistency

| Action | Duration | Easing | Effect |
|--------|----------|--------|--------|
| Page load | 350ms | `cubic-bezier(0.4, 0, 0.2, 1)` | fade + slideUp |
| Component hover | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | translateY(-3px) + shadow |
| Modal open/close | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | scale + fade |
| Shimmer | 1500ms | linear | infinite loop |
| Confetti | 800–1600ms | `ease-in` | fall + rotate + fade |

### Accessible Design Patterns

- **Minimum touch target:** 44×44px (buttons, icon buttons)
- **Color contrast:** All text ≥4.5:1 WCAG AA
- **Focus indicators:** Always visible (use focus-ring shadow)
- **Icon + text:** Always pair icons with text labels in buttons
- **Form labels:** Always above inputs, not placeholders
- **Error messages:** Clear, specific, actionable

---

# v0.dev Implementation Checklist

This checklist covers all assets, tokens, and configuration needed to build StitchSpec in v0.

## ✅ Project Setup

- [ ] Next.js 16+ project created with TypeScript
- [ ] Tailwind CSS configured (v3+)
- [ ] `next/font/google` configured for Inter font
- [ ] Dark mode enabled (class-based: `dark:` prefix)
- [ ] Lucide React installed (`pnpm add lucide-react`)

## ✅ Design Tokens Setup

### CSS Variables (globals.css)

```css
:root {
  /* Primary */
  --color-primary: #4F46E5;
  --color-primary-hover: #6366F1;
  --color-primary-muted: #EEF2FF;

  /* Secondary */
  --color-secondary: #A78BFA;

  /* Accent */
  --color-accent: #10B981;
  --color-accent-dark: #059669;
  --color-accent-light: #D1FAE5;

  /* Status */
  --color-warning: #F59E0B;
  --color-warning-light: #FEF3C7;
  --color-error: #EF4444;
  --color-error-light: #FEE2E2;

  /* Surface */
  --color-surface-0: #111827;
  --color-surface-1: #1F2937;
  --color-surface-2: #374151;
  --color-surface-3: #4B5563;

  /* Text */
  --color-text-primary: #F9FAFB;
  --color-text-secondary: #D1D5DB;
  --color-text-muted: #9CA3AF;
  --color-text-disabled: #6B7280;

  /* Spacing */
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-12: 12px;
  --spacing-16: 16px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-48: 48px;
  --spacing-64: 64px;
  --spacing-96: 96px;

  /* Border Radius */
  --radius-button: 10px;
  --radius-input: 12px;
  --radius-card: 16px;
  --radius-panel: 20px;
  --radius-pill: 999px;

  /* Shadows */
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.35);
  --shadow-elevated: 0 8px 48px rgba(79, 70, 229, 0.15);
  --shadow-button-glow: 0 4px 20px rgba(79, 70, 229, 0.4);
  --shadow-mobile: 0 2px 8px rgba(0, 0, 0, 0.15);
}
```

### Tailwind Config Extensions

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          hover: '#6366F1',
          muted: '#EEF2FF',
        },
        secondary: '#A78BFA',
        accent: {
          DEFAULT: '#10B981',
          dark: '#059669',
          light: '#D1FAE5',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FEF3C7',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#FEE2E2',
        },
        surface: {
          0: '#111827',
          1: '#1F2937',
          2: '#374151',
          3: '#4B5563',
        },
        text: {
          primary: '#F9FAFB',
          secondary: '#D1D5DB',
          muted: '#9CA3AF',
          disabled: '#6B7280',
        },
      },
      borderRadius: {
        button: '10px',
        input: '12px',
        card: '16px',
        panel: '20px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0, 0, 0, 0.35)',
        elevated: '0 8px 48px rgba(79, 70, 229, 0.15)',
        'button-glow': '0 4px 20px rgba(79, 70, 229, 0.4)',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
      },
    },
  },
};
```

## ✅ Font Configuration

### layout.tsx

```jsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

### Tailwind: Use `font-sans` class

All text automatically gets Inter font via `font-sans` class on body or explicit className.

## ✅ Asset Checklist

### Icons (Lucide React)

All icons used throughout StitchSpec are from Lucide React. No custom icons needed except:

- [ ] StitchSpec logo/wordmark (design asset, not Lucide icon)
  - Stitch: 22px weight 700 `#F9FAFB`
  - Spec: 22px weight 800 `#4F46E5`

### Images & Placeholders

Replace all image placeholders with one of:
1. Gradient divs (for UI mockups)
2. Actual uploaded images (after image upload is implemented)
3. Stock image URLs (if real images are provided)

Required placeholders:

- [ ] Hero section visual card (indigo-violet gradient dress + measurements mockup)
- [ ] Upload screen preview (indigo-violet gradient 120×150px)
- [ ] Results dashboard sidebar image (indigo-violet gradient aspect-ratio 3/4)
- [ ] Avatar preview (SVG humanoid outline + garment overlay)
- [ ] Design suggestion thumbnails (3 different indigo/violet/teal gradients)
- [ ] Feature section visuals (measurement rows, avatar with controls, PDF mockup)
- [ ] PDF preview card (white background with document mockup)
- [ ] Confetti animation pieces (no images, CSS only)

### Animations

All animations are CSS-based, no external libraries needed:

- [ ] Page fade-in + slideUp (350ms)
- [ ] Card hover (200ms translateY + shadow)
- [ ] Shimmer/skeleton (1.5s infinite)
- [ ] Spinner (1s linear rotation)
- [ ] Pulse (2s opacity)
- [ ] Confetti (0.8–1.6s fall + rotate + fade)

### PDF Mock Card

The PDF preview on the export screen requires special styling:

- [ ] White background (#FFFFFF) — **only white element on entire app**
- [ ] Dark text (#111827 and #374151 for dark elements inside the PDF)
- [ ] Stacked paper depth effect (3 rotated cards behind main card)
- [ ] Hover rotation + translateY animation

---

## ✅ Component Library Setup

Create organized component structure:

```
components/
├── ui/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── ProgressBar.tsx
│   ├── StepIndicator.tsx
│   └── ...
├── forms/
│   ├── UploadCard.tsx
│   ├── FileInput.tsx
│   └── ...
├── sections/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── FeaturesSection.tsx
│   ├── Footer.tsx
│   └── ...
├── dashboard/
│   ├── TopBar.tsx
│   ├── Sidebar.tsx
│   ├── AvatarPreview.tsx
│   ├── MeasurementTable.tsx
│   ├── SuggestionsPanel.tsx
│   └── ...
└── shared/
    ├── LoadingSkeleton.tsx
    ├── EmptyState.tsx
    ├── ConfettiAnimation.tsx
    └── ...
```

- [ ] All buttons use Button component with size/variant props
- [ ] All shadows use Tailwind shadow utilities (e.g., `shadow-[0_4px_24px_rgba(0,0,0,0.35)]` or CSS variables)
- [ ] All text uses Tailwind text sizing classes (e.g., `text-sm`, `text-base`, `text-2xl`)
- [ ] All colors use Tailwind color utilities (e.g., `bg-primary`, `text-text-secondary`)
- [ ] All spacing uses Tailwind spacing scale (e.g., `p-6`, `gap-4`, `mt-8`)

---

## ✅ Screen Build Order

Build screens in this order for dependency clarity:

### Phase 1: Core Components & Landing

1. [ ] Landing page (Hero + Features + Footer)
2. [ ] Navbar (sticky, responsive drawer on mobile)
3. [ ] Component library reference page

### Phase 2: Upload Flow

4. [ ] Upload screen (Step 1) with 4 state variants
5. [ ] Stub/loading screens for Steps 2 & 3

### Phase 3: Results Dashboard

6. [ ] Results dashboard (Step 3) — most complex screen
   - [ ] Sticky top bar with progress
   - [ ] Left sidebar (design + actions)
   - [ ] Center avatar preview + measurements
   - [ ] Right panel (suggestions + notes + fabrics)
   - [ ] Mobile responsive (drawer + stacking)

### Phase 4: Export & Polish

7. [ ] Export screen (Step 4) with PDF preview + confetti
8. [ ] Global animations & transitions (page loads, hovers)
9. [ ] Mobile responsiveness polish
10. [ ] Accessibility audit (WCAG AA)

---

## ✅ Color Validation Checklist

**Critical:** All colors must match the specification EXACTLY. No Tailwind defaults.

Verify these colors in your final build:

- [ ] Primary `#4F46E5` (buttons, active states)
- [ ] Primary Hover `#6366F1` (button hovers)
- [ ] Primary Muted `#EEF2FF` (light backgrounds)
- [ ] Secondary `#A78BFA` (labels, accents)
- [ ] Accent `#10B981` (success, completion)
- [ ] Accent Dark `#059669` (accent hover)
- [ ] Accent Light `#D1FAE5` (success backgrounds)
- [ ] Warning `#F59E0B` (medium confidence, caution)
- [ ] Warning Light `#FEF3C7` (warning backgrounds)
- [ ] Error `#EF4444` (errors, low confidence)
- [ ] Error Light `#FEE2E2` (error backgrounds)
- [ ] Surface 0 `#111827` (page background)
- [ ] Surface 1 `#1F2937` (card backgrounds)
- [ ] Surface 2 `#374151` (component backgrounds)
- [ ] Surface 3 `#4B5563` (borders, dividers)
- [ ] Text Primary `#F9FAFB` (headings, primary copy)
- [ ] Text Secondary `#D1D5DB` (secondary copy)
- [ ] Text Muted `#9CA3AF` (hints, labels)
- [ ] Text Disabled `#6B7280` (disabled states)

---

## ✅ Responsive Design Checklist

Test all screens at these breakpoints:

- [ ] Mobile (375px): Single column, full padding, drawer navigation
- [ ] Tablet (768px): 2-column layouts, sidebar drawer
- [ ] Desktop (1200px+): 3-column layouts, fixed sidebar
- [ ] Ultra-wide (1600px+): Max-width container centered

Required responsive behaviors:

- [ ] Landing page: Hero stacks vertically on mobile, visual moves below text
- [ ] Upload screen: Centered card on all sizes, tips scroll horizontally on mobile
- [ ] Dashboard: Sidebar → drawer on tablet, full stacking on mobile, scrollable panels
- [ ] Export screen: PDF + panel stack on mobile, grid on desktop

---

## ✅ Performance Considerations

- [ ] Images optimized (use next/image for real images)
- [ ] CSS animations use `will-change` and `transform` for GPU acceleration
- [ ] Skeleton animations use CSS, not JavaScript
- [ ] Confetti uses simple CSS transforms, not Framer Motion or GSAP
- [ ] No unused CSS (Tailwind purging configured)
- [ ] Mobile shadows reduced (shadow-mobile class on mobile)
- [ ] Lazy load images where appropriate

---

## ✅ Accessibility Checklist

- [ ] All buttons have minimum 44×44px touch target
- [ ] All text meets 4.5:1 contrast ratio (WCAG AA)
- [ ] All icons paired with text labels
- [ ] All inputs have associated labels (not just placeholders)
- [ ] Focus indicators always visible (focus-ring shadow)
- [ ] Color not the only indicator (use icons + text for status)
- [ ] Form errors clear and actionable
- [ ] Navigation keyboard accessible (Tab order logical)
- [ ] Screen reader text where needed (sr-only class)
- [ ] Semantic HTML (`<button>`, `<form>`, `<nav>`, `<main>`)

---

## ✅ Browser Support

- [ ] Modern browsers (Chrome, Firefox, Safari, Edge latest)
- [ ] No CSS Grid support required (use flexbox for older support if needed)
- [ ] No advanced backdrop-filter support fallback (progressive enhancement)
- [ ] Mobile browsers: iOS Safari 15+, Chrome Android

---

## ✅ Final Quality Gate

Before shipping:

- [ ] All colors validated against spec
- [ ] All typography matches spec (sizes, weights, spacing)
- [ ] All shadows applied correctly
- [ ] All animations smooth (60fps)
- [ ] Mobile completely responsive
- [ ] Accessibility audit passed (WCAG AA)
- [ ] No console errors or warnings
- [ ] All images optimized
- [ ] Lighthouse score ≥85
- [ ] Page load time <2.5s

---

## Implementation Notes

1. **Inter Font:** Must be imported from `next/font/google`. System fonts are not acceptable.
2. **No Component Libraries:** Do not use shadcn, Material UI, or Chakra UI. Build custom components styled with Tailwind.
3. **Lucide Icons Only:** All icons must come from Lucide React. No custom SVG icons.
4. **Dark Mode Only:** Entire app is dark mode. White is only used in the PDF preview card.
5. **Color Exactness:** Colors must be exact hex values. No color variations, no opacity blending on colors.
6. **Responsive First:** Mobile design first, enhance for tablet/desktop.
7. **Performance:** Confetti and skeleton animations use CSS, not JavaScript where possible.
8. **Accessibility:** Every interactive element must be keyboard accessible and have proper focus states.

---

**End of Design System Document**

This document serves as the complete specification for building StitchSpec. All screens, components, and interactions are defined here. When implementing in v0, refer to this document for every color, size, spacing, and behavior decision.

