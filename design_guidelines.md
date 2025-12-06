# Star Wars Sabacc Card Game - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Star Wars cantina aesthetics, particularly the iconic Sabacc table from Solo: A Star Wars Story, combined with modern card game interfaces like PokerStars and 888poker for betting mechanics clarity.

## Core Design Principles
1. **Immersive Cantina Atmosphere**: Transport players to a smoky, dimly-lit Star Wars gambling den
2. **Authentic Sabacc Experience**: Honor the lore while maintaining modern usability
3. **Clear Game State**: Despite thematic richness, ensure betting actions and hand values are instantly readable
4. **Tension & Drama**: Visual design should heighten the gambling tension and Sabacc Shift suspense

## Typography

**Primary Font**: SF Pro Display
- Hero/Title: 48px Bold (game title, major headings)
- Section Headers: 32px Semibold (pot totals, player names)
- Body Text: 18px Regular (card values, instructions)
- UI Elements: 16px Medium (buttons, labels)

**Accent Font**: Aurebesh (Star Wars alphabet)
- Decorative elements only
- Background watermarks
- Card suit symbols

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8)

**Game Table Layout**:
- Hexagonal Sabacc table at center (matching reference image)
- Player positions arranged around table (bottom = human player, top/sides = AI)
- Fixed aspect ratio viewport to maintain table proportions
- Betting controls anchored to bottom for easy access
- Pot displays at table center

## Color Palette (User-Specified)

**Applied to Game Elements**:
- **Primary #FFE81F**: Credit chips, winning highlights, bet amounts, primary CTAs
- **Secondary #000000**: Card backgrounds, table felt texture overlay
- **Accent #4A90E2**: Active player indicators, lightsaber glow effects, selected cards
- **Background #1C1C1E**: Main game background, cantina environment
- **Card Base #FFFFFF**: Card faces with aged/worn texture
- **Danger #FF3B30**: Bombing Out state, fold actions, negative scores

## Component Library

### Sabacc Table
- Hexagonal table surface with textured felt appearance
- Subtle inner shadow creating depth
- Chip stacks for Hand Pot and Sabacc Pot at center
- Player betting zones marked with subtle outlines

### Sabacc Cards
- Rectangular cards with rounded corners (border-radius: 8px)
- Worn, weathered texture overlay on card faces
- Large, centered numeric value
- Suit symbol (small) in corners
- Sylop cards marked with distinctive zero symbol
- Card back design: Star Wars Imperial/Rebel insignia pattern

### Player Areas
- Semi-transparent panels for each player (AI and human)
- Credit count display with chip icon
- Current bet amount
- Hand cards spread horizontally
- Active player: blue (#4A90E2) glow border

### Betting Interface
- Bottom-anchored control panel
- Chip denomination buttons (5, 10, 25, 50, 100 credits)
- Action buttons: Call, Raise, Fold, Stand, Draw Card, Discard to Junk
- Current bet slider for raise amounts
- Pot total displays with visual chip representations

### Sabacc Shift Indicator
- Prominent alert when Shift occurs
- Brief screen flash effect (#FFE81F at 20% opacity)
- Sound effect trigger point
- Visual card shuffle animation during shift

### Game State Displays
- Round counter
- Turn indicator (whose action it is)
- Game phase label (Betting Round, Drawing Phase, Showdown)
- Winner announcement modal with dramatic reveal

## Visual Effects

**Glow Effects**:
- Interactive cards: 4px blue (#4A90E2) glow on hover
- Winning hand: pulsing yellow (#FFE81F) glow
- Active buttons: subtle lightsaber-style glow

**Animations** (minimal, purposeful):
- Card dealing: smooth slide from deck (0.3s ease-out)
- Chip movements to pot (0.5s with bounce)
- Sabacc Shift: brief rotation of all cards (0.4s)
- Winner reveal: spotlight effect on winning player

## Background Environment

**Cantina Atmosphere**:
- Dark space background (#1C1C1E) with subtle star field
- Semi-transparent overlay suggesting cantina interior
- Ambient lighting effects (warm orange/yellow tints around edges)
- Depth created through layered transparency

## Accessibility

- Maintain 4.5:1 contrast ratio for all text against backgrounds
- Card values use large, clear typography
- Color-blind friendly suit symbols (use shapes, not just colors)
- Keyboard navigation for all betting actions
- Clear focus states on interactive elements

## Responsive Behavior

**Desktop (1024px+)**: Full hexagonal table, all players visible
**Tablet (768px-1023px)**: Slightly compressed table, maintain all functionality
**Mobile (< 768px)**: Simplified linear layout, cards stack vertically, betting controls remain fixed at bottom

## Images

**Background Image**: Cantina interior atmosphere - blurred, dark, with warm ambient lighting suggesting a Star Wars gambling den. Low opacity (20-30%) to not overwhelm game elements.

**Card Textures**: Weathered, worn appearance on card faces to suggest well-used gambling cards

**No large hero image** - Game interface is the hero, immediately playable

---

**Key Deliverable**: A visually rich, authentic Sabacc gambling experience that balances Star Wars immersion with clear, usable card game mechanics. Every visual element should reinforce the high-stakes cantina gambling atmosphere while ensuring players can make informed betting decisions quickly.