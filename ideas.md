# Miracle Chapel — Design Direction

## Three Possible Directions

### Theme Name: Warm Liturgical Modernism
**Very Brief Intro:** A contemporary church identity grounded in deep teal, burgundy, antique gold, and warm ivory. Editorial photography, generous breathing room, and quiet ceremonial details make the site feel present, human, and rooted.
**Probability:** 0.08

### Theme Name: Quiet Documentary
**Very Brief Intro:** A restrained, photo-led identity that treats the congregation and the building as the story. Soft neutrals, narrow type, and calm pacing create a reflective, journal-like experience.
**Probability:** 0.05

### Theme Name: Sunlit Workshop
**Very Brief Intro:** An energetic community direction inspired by hands at work, open doors, and shared service. Bright paper tones, playful color blocks, and practical signposting make every action feel approachable.
**Probability:** 0.02

## Chosen Direction: Warm Liturgical Modernism

### Design Movement
Contemporary liturgical editorial design: the visual calm of a printed parish bulletin, the precision of a small cultural institution, and the warmth of a lived-in community hall.

### Core Principles
1. **Presence over polish:** Real church photographs and modest architectural details should feel more valuable than glossy stock imagery.
2. **Ceremony in the details:** Thin rules, sun-ray marks, brass accents, and restrained burgundy moments create a sense of rhythm without feeling ornate.
3. **Asymmetric hospitality:** Content should open outward from a strong editorial column rather than collapsing into a centered marketing grid.
4. **Clarity is care:** Navigation, service times, welcome language, and contact paths should be easy to find and easy to act on.

### Color Philosophy
Deep teal anchors the identity with a sense of steadiness and sanctuary. Burgundy brings human warmth and the visual memory of upholstered church chairs. Antique gold is used sparingly as a glint of hope, while warm ivory keeps the whole system tactile and daylight-friendly. Charcoal replaces harsh black so text stays grounded rather than severe.

### Layout Paradigm
An editorial, left-anchored layout with a slim utility rail, an oversized hero statement, and alternating image/text compositions. Sections should feel like pages in a thoughtful program: one strong visual, one clear idea, one next step. On small screens the rail becomes a compact top bar and the asymmetry resolves into stacked, readable chapters.

### Signature Elements
- A small sun-ray motif that echoes the supplied Miracle Chapel emblem and appears beside section labels and key dates.
- Fine brass rules and offset burgundy blocks that visually mark transitions between worship, community, and invitation.
- Image frames with a subtle paper-edge treatment: quiet borders, gentle shadow, and occasional caption text that feels archival rather than decorative.

### Interaction Philosophy
Interactions should feel like opening a door, not launching a campaign. Links use clear underlines or short arrows, buttons lift by a few pixels with a quick ease-out, and mobile navigation opens as a calm, full-width panel. Focus states remain visible and warm; the experience should be welcoming to keyboard users and people browsing on older phones.

### Animation
Use short, low-drama reveals: hero text rises 12px into place, image frames fade in with a slight translate, and cards stagger by 50ms. Hover states can deepen the teal, brighten the brass rule, or shift an image by 2px. Avoid looping motion except for a barely perceptible ambient sun-ray shimmer in the hero. Respect `prefers-reduced-motion` by removing entrance transforms and all ambient animation.

### Typography System
Use **DM Serif Display** for major headlines and **Manrope** for body copy, navigation, labels, and buttons. Display headlines should be large and compact with occasional italic emphasis; body copy should sit between 16px and 18px with a generous line-height. Utility labels use uppercase Manrope at 0.16em tracking, always paired with a small sun-ray mark or rule.

### Brand Essence
**Positioning:** Miracle Chapel is a welcoming Christian community for people seeking prayer, belonging, and a place to grow together — with a lived-in, local spirit rather than a distant institution.

**Personality:** Grounded, hopeful, open-handed.

### Brand Voice
Headlines should sound like invitations with conviction, never corporate slogans. CTAs should be direct and human. Microcopy should make first-time visitors feel expected, not marketed to.

**Example lines:**
- “A place to bring your whole week.”
- “Come as you are. Leave with people beside you.”

### Wordmark & Logo
Keep the supplied Miracle Chapel logo as the primary brand signature wherever the original mark is available. Pair it with a custom typographic lockup: a compact uppercase wordmark in Manrope with generous tracking, and a small sun-ray/cross symbol set above or to the left. Never render the name as a generic default heading.

### Signature Brand Color
**Miracle Teal — #006F6A.** It is calm enough for sanctuary, distinctive enough to own the interface, and naturally complements the burgundy and brass already present in the supplied emblem and church photographs.

## Content Structure

The home page will be a single, responsive narrative with a utility bar, primary navigation, hero introduction, worship times, welcome statement, community invitation, photo gallery using the supplied church images, a short events preview, and a clear contact/footer area. Content will avoid invented reviews, ratings, or testimonials. Placeholder details will be labeled as contact prompts rather than presented as verified facts.
