# BIG Intelligence — Website Rebuild Instructions for Claude Code
**Version:** 2.1  
**Status:** Build-Ready  
**Owner:** RaSheem Barnett, Co-Founder & COO

---

## PROJECT OVERVIEW

Rebuild the BIG Intelligence website from scratch. The current site looks like a generic SaaS consulting template — it needs to be replaced with something that reads as a serious, mature **automotive technology company** with institutional-grade credibility, centered on a single flagship product.

**Core Brand Truth:** BIG Intelligence is not a consulting shop. It is an automotive technology company building the AI engineering infrastructure layer for the software-defined vehicle era. The flagship product is **Nexus**. Every design and copy decision should reinforce this.

### STRATEGIC POSITIONING — READ THIS FIRST

**Nexus is the company. UGP is proof.**

The Universal Garage Protocol (UGP) is NOT presented as a co-equal second platform. It is featured as a **proof-of-concept** — a real vehicle feature that the founding team took from ideation through patent-pending IP using the exact engineering workflow Nexus now automates. This serves two purposes:

1. It answers the investor question "can this team actually build?" with a concrete, documented artifact (USPTO #63/973,930).
2. It demonstrates that Nexus methodology produces real, defensible IP — not just documentation.

UGP gets a section, but it lives under the Nexus proof narrative. The headline framing is: *"We didn't just build Nexus to document other people's features. We used it to build our own — and filed a patent."*

Do NOT present UGP as a separate platform with equal billing to Nexus anywhere on the public-facing site.

---

## TECH STACK

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Fonts:** Load via `next/font` from Google Fonts
  - Display/Headers: `Bebas Neue` (all-caps, engineering gravitas)
  - Body/UI: `DM Sans` (clean, modern, readable)
  - Data/Code callouts: `DM Mono`
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel (configure `vercel.json` if needed)

---

## BRAND IDENTITY

### Colors
```css
--bg-primary: #080B0F        /* Deep navy-black — main background */
--bg-secondary: #0D1117      /* Slightly lighter — card backgrounds */
--bg-surface: #111820        /* Elevated surfaces, borders */
--accent-teal: #00C2A8       /* Primary accent — CTAs, highlights */
--accent-teal-dim: #00C2A820 /* Teal with transparency — glows, fills */
--text-primary: #F0F4F8      /* Near-white body text */
--text-secondary: #8B9AB0    /* Muted supporting text */
--text-dim: #4A5568           /* Placeholder, disabled */
--border: #1C2A3A            /* Subtle borders */
--ugp-blue: #0066CC          /* UGP platform color */
--nexus-purple: #7B2FBE      /* Nexus platform color */
```

### Logo Usage
- Use `Logo_White2x.png` on dark backgrounds (primary)
- Use `BIG_Icon2x.png` for favicon and compact contexts
- The brand name is written **BIG Intelligence** (not B.I.G. Intelligence) in all UI except where the pitch deck uses the period-separated form

### Typography Rules
- Section headings: Bebas Neue, tracked wide (`letter-spacing: 0.05em`)
- Body: DM Sans 400/500
- Data callouts, stats: DM Mono
- Never use Inter, Roboto, or system fonts

---

## SITE ARCHITECTURE

```
/                   → Home (hero + Nexus overview + proof section + team + CTA)
/nexus              → Nexus platform detail page
/contact            → Contact page
```

For the initial build, everything can be a single-page layout with anchor links. Build it as a multi-section SPA on the Home route. There is NO `/platforms/ugp` top-level page — UGP is referenced only within the proof/traction section.

---

## PAGE SECTIONS — HOME

### 1. NAVIGATION

Fixed top nav, dark with subtle blur backdrop.

**Left:** BIG Intelligence logo (white version)  
**Center:** `Nexus` | `Technology` | `Team` | `Contact`  
**Right:** `Request a Demo` button — teal outline, small

Style: border-bottom `1px solid var(--border)`, `backdrop-filter: blur(12px)`, background `rgba(8,11,15,0.85)`

---

### 2. HERO SECTION

**Aesthetic:** Editorial + industrial. Think automotive engineering spec sheet meets Bloomberg terminal. Dark, precise, data-forward.

**Layout:** Full viewport height. Left-heavy text layout with a right-side visual element.

**Headline (Bebas Neue, large):**
```
THE AI ENGINEERING
INTELLIGENCE LAYER
FOR AUTOMOTIVE.
```

**Subheadline (DM Sans, 18px, muted):**
```
Most automotive warranty liability originates from feature design gaps 
that existed before a single line of code was written. Nexus intercepts 
those gaps at the source — before they ship in millions of vehicles.
```

**CTA Row:**
- Primary: `Explore Nexus →` (teal filled)
- Secondary: `Request a Demo` (outline)

**Right Visual:**
An animated technical diagram — stylized V-model schematic with teal accent lines tracing the left side (concept → requirements → design → validation). Use Framer Motion for a sequential line-draw animation on load, reinforcing the "left side of the V" narrative. Keep it abstract engineering, not stock-photo automotive.

**Stats Bar** (below hero, full-width, border top/bottom):
```
$50B+  Annual Automotive Warranty Cost  |  13  AI Agents  |  30+  Years OEM Experience  |  10  Patents
```
Style: DM Mono font, teal accent numbers, muted labels, horizontal rule separators.

---

### 3. NEXUS PLATFORM OVERVIEW

**Section Header (Bebas Neue):**
```
NEXUS
INTERCEPT THE RISK BEFORE IT SHIPS.
```

**Subtitle (DM Sans, muted):**
```
The automotive industry spends $50B+ annually on warranty claims. 
The majority traces back to feature design gaps that were present 
at concept stage — and missed. Nexus is the AI engineering intelligence 
layer that catches them first.

13 specialized AI agents. 5 engineering squads. One continuous system 
that automates the left side of the V-model — before a single line of code is written.
```

**Layout:** Full-width feature section. Left side: copy + stats. Right side: squad architecture diagram (visual grid of 5 squads × agents, styled like a technical org chart with colored squad headers matching the pitch deck).

**Squad Grid** — display all 5 squads with their agents listed beneath:

| Squad | Agents |
|---|---|
| Concept Squad | Ideation · Feature Description · Use Case · Regulatory |
| Engineering Squad | Requirements · MBSE Design · V&V |
| Assurance Squad | HARA (ISO 26262) · TARA (ISO 21434) |
| Reliability Squad | DFMEA · Data Analytics |
| Lifecycle Squad | Service Strategy · Manufacturing Strategy |

Above the grid, show the Master Orchestrator as a top-level node connecting to all squads.

**Key Value Props** (4-up stat grid, DM Mono):
- `$50B+` Annual warranty problem addressed
- `Hours` not months — full 13-doc package
- `10–20×` ROI vs. manual engineering cost
- `30 yrs` of OEM expertise encoded per agent

**CTA:** `Request Early Access →` (teal filled, centered below grid)

---

### 4. PROBLEM / CONVICTION STATEMENT

Full-width dark section. This is the "why we exist" moment.

**Layout:** Centered, max-width 800px, generous vertical padding.

**Headline (Bebas Neue, 48px):**
```
$50 BILLION DOLLARS.
EVERY YEAR.
MOST OF IT PREVENTABLE.
```

**Body (DM Sans, 18px, muted):**
```
The automotive industry pays $50B+ annually in warranty claims. 
The root cause is almost never the code. It's the engineering 
decisions that happened upstream — requirements that were ambiguous, 
hazard analyses that were rushed, failure modes that weren't modeled 
until something broke in the field.

By the time a warranty claim is filed, the gap that caused it was 
present at feature concept. It just went undetected through every 
gate that was supposed to catch it.

Nexus moves the interception point to where the leverage actually is —
before the V-model's right side is ever built.

BIG Intelligence was founded by the engineers who sat inside those 
programs and watched it happen. We know exactly where the gaps form.
```

---

### 5. PROOF SECTION — "WE BUILT IT ON NEXUS FIRST"

This section is critical. It bridges credibility from "we have a platform" to "we have demonstrated it on a real vehicle feature."

**Section Header:**
```
PROOF OF PROCESS
WE USED NEXUS TO BUILD OUR OWN IP.
```

**Body:**
```
Before we asked OEMs to trust Nexus with their programs, we ran 
a real vehicle feature through the complete workflow ourselves.

The result: Universal Garage Protocol — a cellular relay architecture 
that replaces HomeLink entirely. 99%+ uptime. 60-second QR setup. 
$15 BOM vs. $40–100 incumbent. Patent filed February 2026.

This is what Nexus produces. Not documentation for its own sake — 
but engineering artifacts defensible enough to protect as IP.
```

**Proof Point Cards** (3-up horizontal):

1. **USPTO #63/973,930**  
   Provisional patent filed February 2026 — "Universal Provisioning System and Method for Vehicle-to-Garage Door Opener Authentication and Control"

2. **MVP: Production-Ready**  
   Android v1.0.0 · AWS IoT Core deployed · Firmware v6.0.0 · Real-time Socket.IO

3. **Full Engineering Package**  
   Concept → Requirements → Architecture → V&V → DFMEA — the complete left-side V artifact set, generated through the Nexus workflow

Style: Cards with `--bg-secondary` background, teal left-border, DM Mono labels. NOT color-coded as a "platform" — this is evidence, not a product listing.

**Note for Claude Code:** Do NOT include a CTA to "explore UGP" or link to a UGP product page here. This section ends with the proof, not a product pitch.

---

### 6. TRACTION / PROOF POINTS

Section title: `TRACTION`

**Milestone cards grid.**

```
✓  Nexus Architecture Complete   13-agent system · LangGraph + AWS Bedrock
✓  Coherence Score Agent Live    Running on AWS Bedrock via AWS Amplify
✓  AWS Infrastructure Deployed   Lambda · API Gateway · Bedrock · SSM Parameter Store
✓  USPTO Provisional Filed       #63/973,930 — February 2026
✓  UGP MVP Production-Ready      Android v1.0.0 · AWS IoT Core deployed
✓  Seed Round Active             $300K milestone-driven raise in progress
```

Style: Cards with `--bg-secondary` background, teal left-border accent, DM Mono for the label. No Toyota reference anywhere.

---

### 7. TEAM SECTION

Section title: `THE TEAM`  
Subtitle: `Founded by engineers who built the systems the industry depends on.`

**Two-person layout only — Karl and RaSheem as Co-Founders.**

#### Karl Clark — Co-Founder & CEO
- Location: Belleville, MI (Detroit Metro)
- Credential highlights:
  - Former Global Manager, Ford Motor Company — 20+ years
  - Diagnostics Service Products Manager — 85+ engineers across 5 continents
  - 10 US Patents in connected vehicle technology, OTA updates, and diagnostics
  - Pioneered Ford's Feature organization — built the processes Nexus now automates
  - Inventor: USPTO Application #63/973,930 (UGP, filed February 2026)

#### RaSheem Barnett — Co-Founder & COO
- Location: Houston, TX
- Credential highlights:
  - 18 years automotive experience — OEM and Tier 1
  - Former Senior Manager, Harman International (Samsung) — electrical, systems, release, and validation engineering
  - Former role at Chrysler/Stellantis — vehicle electrical systems
  - Founder & operator — tax firm, real estate brokerage, construction company, AI consulting firm
  - Leads business development, fundraising strategy, GTM, and operations at BIG Intelligence

**Card design:**
- Dark card with subtle top-border in teal
- Initials avatar (styled, not photo placeholder)
- Name in Bebas Neue
- Title in DM Mono teal
- Location + credential bullets in DM Sans
- No "more" button — show the full credential list

---

### 8. TECHNOLOGY / ARCHITECTURE CALLOUT

Section title: `BUILT ON ENTERPRISE INFRASTRUCTURE`

Three-column feature grid showing the technical credibility stack:

```
AWS Bedrock          Claude Sonnet inference · enterprise-grade AI
LangGraph DAG        Multi-agent orchestration · configurable HITL gates
AWS IoT Core         Device Shadows · MQTT · 99%+ uptime
Single-Tenant        KMS encryption · CloudTrail audit · OEM-grade security
ASPICE Compliance    Full audit trail · ISO 26262 · ISO 21434
Tool-Agnostic        Word/PDF today → Cameo / Rhapsody tomorrow
```

Style: Minimal — icon + label + description. No cards. Horizontal lines between rows. Very austere, spec-sheet aesthetic.

---

### 9. CONTACT / CTA SECTION

**Headline:** `PARTNER. INVEST. BUILD WITH US.`

**Subheadline:** We're actively engaging OEM partners, Tier 1 suppliers, and investors. If you're building for the SDV era, let's talk.

**Three column intent cards:**
1. **OEM / Tier 1 Partnership** — Nexus pilot program · early access
2. **Investor Relations** — Seed round · $300K · milestone-driven
3. **General Inquiry** — Engineering, press, or BD conversations

Each card has a single `→ Get in Touch` CTA linking to `mailto:inquire@BigIntelligenceAI.com`

**Footer:**
- Logo (white)
- Tagline: `Engineering Defined.`
- Links: Nexus | Team | Contact | LinkedIn
- Legal: `© 2026 BIG Intelligence. All rights reserved. Confidential.`
- Contact: `inquire@BigIntelligenceAI.com` | `(313) 570-2176` | Detroit Metro + Houston, TX

---

## PLATFORM DETAIL PAGE (Phase 2 — can be stub page initially)

### `/nexus`
Full breakdown of the 13-agent architecture, squad structure diagram, compliance framework (ISO 26262, ISO 21434, ASPICE), SaaS pricing model, and a demo request form.

---

## ANIMATION GUIDELINES

Use Framer Motion throughout. Keep animations purposeful — not decorative.

- **Page load:** Staggered fade-up on hero text (`y: 20 → 0`, `opacity: 0 → 1`, 0.6s ease, 0.1s stagger per line)
- **Stats bar:** Count-up animation on numbers when scrolled into view
- **Section headers:** Slide-in from left with opacity, triggered on scroll
- **Cards:** Scale-in on scroll entry (`scale: 0.97 → 1.0`, `opacity: 0 → 1`)
- **Teal accents:** Subtle pulse/glow on teal elements (`box-shadow` keyframe animation)
- **Hero visual:** Line-draw SVG animation using `pathLength` Framer Motion prop

Avoid: bouncing, spinning, parallax on mobile, excessive staggering that delays content.

---

## COPY TONE GUIDE

- **Never say:** "AI-powered," "next-generation," "transformative," "cutting-edge," "innovative solutions"
- **Always say:** Specific claims. Specific numbers. Specific outcomes.
- **Voice:** Confident, precise, insider. We're engineers talking to engineers and the people who fund them.
- **Avoid:** Consulting/agency language. We are not a services firm. We are a product company.
- **Avoid:** Startup humility hedges. We have 18–20+ years in these systems. Own it.

---

## FILE STRUCTURE

```
/app
  layout.tsx          ← Root layout, fonts, metadata
  page.tsx            ← Home — all sections assembled
  /nexus/page.tsx     ← Nexus platform detail
  /contact/page.tsx

/components
  /layout
    Navbar.tsx
    Footer.tsx
  /sections
    Hero.tsx
    NexusOverview.tsx
    ConvictionStatement.tsx
    ProofSection.tsx
    TractionGrid.tsx
    TeamSection.tsx
    TechStack.tsx
    ContactCTA.tsx
  /ui
    StatCard.tsx
    SquadDiagram.tsx
    TeamCard.tsx
    TractionCard.tsx
    ProofCard.tsx
    Button.tsx

/public
  /images
    logo-white.png     ← Logo_White2x.png
    logo-color.png     ← Logo2x.png
    icon.png           ← BIG_Icon2x.png

/styles
  globals.css          ← CSS variables, base resets, Tailwind directives
```

---

## KEY DECISIONS & RATIONALE

| Decision | Rationale |
|---|---|
| Dark theme only | Matches brand identity; signals technical credibility; avoids generic SaaS look |
| Nexus is the product; UGP is proof | Cleaner investor thesis; avoids two-platform confusion; UGP credentializes the methodology |
| No carousel/sliders | They signal consulting/agency immaturity |
| No stock photography | Automotive stock photos cheapen the brand |
| Stats in DM Mono | Engineering precision; the monospace signals data/spec, not marketing |
| Two founders only | Cleaner, more defensible; avoids questions about team members not core to the pitch |
| No "services" language | BIG Intelligence is a product company, not a consulting firm |
| Traction section over testimonials | We don't have testimonials yet; milestones are more credible at this stage |
| V-model hero visual | Instantly signals deep automotive/systems engineering context to the right audience |

---

## DO NOT INCLUDE

- Any reference to UGP as a co-equal product, second platform, or separate initiative
- Any mention of Toyota partnership or OEM partnership discussions
- Generic "AI transformation" stock imagery
- Any reference to Michael Armstead, Derek Porter, or Maurice Stokes
- Services/consulting menu items or language
- "Get Started" as a CTA (too generic)
- Fake testimonials or placeholder quotes
- Chatbot or live chat widget
- Cookie consent banners
- A `/platforms/ugp` page or nav item

---

## LAUNCH CHECKLIST

- [ ] `next/font` configured for Bebas Neue + DM Sans + DM Mono
- [ ] CSS variables defined in `globals.css`
- [ ] OG meta tags set (`title`, `description`, `og:image`)
- [ ] Favicon using `BIG_Icon2x.png`
- [ ] Mobile-responsive at 375px, 768px, 1280px, 1440px
- [ ] All CTAs link to `mailto:inquire@BigIntelligenceAI.com` or anchor links
- [ ] No broken image paths
- [ ] Lighthouse performance > 85
- [ ] `vercel.json` present for deployment

---

*Built by BIG Intelligence · Engineering Defined.*
