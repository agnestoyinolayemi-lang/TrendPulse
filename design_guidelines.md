# Design Guidelines: Social Media Trending Aggregator

## Design Approach

**Selected Approach:** Design System-inspired with Linear/Product Hunt influences
**Justification:** This is a utility-focused, information-dense dashboard requiring clean presentation of real-time data streams. The design prioritizes scanability, quick information processing, and minimal distraction.

**Key Principles:**
- Content-first hierarchy with generous whitespace between cards
- Clean, modern aesthetic that doesn't compete with trending content
- Platform color-coding for instant source recognition
- Fast visual scanning through consistent card structures

## Typography

**Font Stack:** Inter (via Google Fonts CDN)
- Page title/headers: 32px/700 (font-bold text-3xl)
- Section headers: 24px/600 (font-semibold text-2xl)
- Card titles: 18px/600 (font-semibold text-lg)
- Metadata/stats: 14px/500 (font-medium text-sm)
- Body text: 16px/400 (font-normal text-base)
- Platform tags: 12px/600 (font-semibold text-xs uppercase)

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16
- Card padding: p-6
- Card gaps: gap-6
- Section spacing: mb-8 to mb-12
- Container padding: px-6 md:px-8

**Container Structure:**
- Max width: max-w-7xl
- Centered: mx-auto
- No hero section (dashboard-style immediate content)

## Component Library

**Navigation Header:**
- Fixed top bar with app logo/title on left
- Filter pills/tabs in center (All, Reddit, Twitter, Hacker News)
- Auto-refresh toggle and timestamp on right
- Border bottom with subtle shadow
- Height: h-16, padding: px-6

**Trending Card:**
- Rounded corners: rounded-lg
- Border: border with hover elevation effect
- Platform tag: Small pill in top-left corner with platform-specific styling
- Title: Bold, 2-line truncation with ellipsis
- Metrics row: Upvotes/likes, comments, time posted (icons + numbers)
- Click target: Entire card is clickable with subtle hover state
- Spacing: p-6 internal padding

**Filter System:**
- Pill-style buttons in horizontal row
- Active state: filled background
- Inactive state: outlined with transparent background
- Spacing: gap-2 between pills
- Size: px-4 py-2

**Platform Tags:**
- Reddit: Small orange accent
- Twitter/X: Small blue accent  
- Hacker News: Small amber accent
- Uppercase text, rounded-full, px-3 py-1

**Metrics Display:**
- Horizontal flexbox with gap-6
- Icon + number pairs
- Icons from Heroicons (arrow-up for upvotes, chat-bubble for comments, clock for time)
- Muted styling for secondary information

**Grid Layout:**
- Desktop (lg): 3 columns (grid-cols-3)
- Tablet (md): 2 columns (grid-cols-2)
- Mobile: 1 column (grid-cols-1)
- Gap: gap-6

**Empty States:**
- Centered content when no results
- Icon + heading + description pattern
- Subtle suggestion to try different filter

**Loading States:**
- Skeleton cards matching actual card dimensions
- Pulsing animation
- 6-9 skeleton cards in grid during load

## Animations

**Minimal Motion:**
- Card hover: Subtle translate-y lift (transform: translateY(-2px))
- Filter pills: Quick background transition (150ms)
- No scroll animations or parallax effects
- Content fade-in on initial load only

## Images

**No Hero Image:** This is a dashboard-style application where users need immediate access to trending content. Skip traditional hero sections.

**Platform Icons:** Use official platform logos/icons in filter tabs and card tags for instant recognition.

**Content Thumbnails:** If trending posts include images/previews, display as small square thumbnails (80px × 80px) on the right side of cards.