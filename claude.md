# Project: big-website

## Overview
BIG Intelligence corporate website. Single-page layout showcasing Nexus — the AI engineering intelligence layer for automotive. Dark theme, institutional-grade credibility.

**Status**: 🚧 In Development

## Tech Stack
- **Type**: Website
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Bebas Neue, DM Sans, DM Mono (via next/font)
- **Deployment**: Netlify
- **Languages**: TypeScript

## Project Structure
```
/
├── app/              # Next.js App Router pages
│   ├── layout.tsx    # Root layout with fonts + metadata
│   ├── page.tsx      # Home (all sections)
│   ├── nexus/        # Nexus stub page
│   └── contact/      # Contact page
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Hero, NexusOverview, etc.
│   └── ui/           # Button, StatCard, etc.
├── public/images/    # Logo, icon assets
├── styles/           # globals.css with CSS variables
└── netlify.toml      # Netlify deploy config
```

## Active Agent
**Current Role**: Frontend Dev

**Agent Context**: Building site from scratch per full spec. Phase-by-phase.

## Key Rules
- Nexus is THE product. UGP is proof-of-process only — never co-equal.
- Dark theme only (#080B0F). No light mode.
- No consulting/services language. Product company voice.
- No stock photography. No fake testimonials.
- Team: Karl Clark + RaSheem Barnett only. No others.
- Fonts: Bebas Neue + DM Sans + DM Mono only. Never Inter/Roboto/Arial.
- $50B+ warranty figure anchors hero stats + conviction statement.

## Deployment
- **Platform**: Netlify
- **Production Branch**: main
- **Build Command**: `npm run build`
- **Output Directory**: `.next`

## Current Sprint/Tasks
- [x] Phase 1: Foundation (Next.js, fonts, globals.css, layout, netlify.toml)
- [ ] Phase 2: UI Components
- [ ] Phase 3: Section Components
- [ ] Phase 4: Assembly + Animation
- [ ] Phase 5: Routes + Deploy Config
