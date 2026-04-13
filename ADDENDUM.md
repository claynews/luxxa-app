# LUXXA — Complete Feature Reference (ADDENDUM)
> Compiled from OurDream.ai + Playbox.com deep dive — April 9, 2026
> This file is the reference bible for Phases 2-7. Claude Code should read this when building features beyond Phase 1.

---

## TABLE OF CONTENTS
1. Navigation & App Structure
2. Explore Page (detailed)
3. Character Profile (detailed)
4. Image Generation (detailed)
5. Video Generation (detailed)
6. Chat System (detailed)
7. Character Builder / My AI (detailed)
8. Writing Style & AI Model Settings
9. Voice System
10. Memory System
11. User Persona System
12. Profile & Settings Page
13. Notifications
14. Referral System
15. Affiliate Program
16. Pricing (simplified)
17. Feed & Community Pages
18. Preset System Architecture
19. Design Notes (Luxxa differentiation)

---

## 1. NAVIGATION & APP STRUCTURE

**Sidebar (hamburger menu, slides from left):**
- Create
- ─── divider ───
- Explore (highlighted when active)
- Chats
- Generate
- My AI
- Feed
- Community
- ─── Upgrade button (pink CTA) ───
- Affiliate
- Referral
- Twitter / Reddit (social links)
- More
- TERMS & POLICIES

**Bottom Tab Bar (mobile, always visible):**
- Explore | Chat | Create | Generate | My AI
- Each with icon + label

**Top Bar:**
- Hamburger menu (left)
- Luxxa logo (center-left)
- Upgrade button (pink, right)
- Notification bell with badge count (far right)

---

## 2. EXPLORE PAGE

**Layout (top to bottom):**
1. Promo banner (dismissible, horizontal — sales/promotions)
2. Search bar: placeholder "Try 'Busty blonde' or 'Petite asian'"
3. Filter row: Gender dropdown (Female/Male/All) | Style dropdown (Any/Realistic/Anime) | Age dropdown (Any/18-25/25-35/etc.)
4. Sort control: Popular · Month (time period selector)
5. Category tags (horizontal scroll): All, Group-Chats, MILF, Teen, Asian, Girlfriend, Athletic, Caring, Virgin, College Student, Submissive, Dominant, BDSM, Romantic, Slow Burn, etc.
6. Character card grid (2 columns on mobile)

**Character Card:**
- Full-bleed image (tall aspect ratio ~2:3)
- Name + age overlaid at bottom-left (white text, subtle shadow)
- Tagline below name (smaller, gray)
- Tags not shown on card (shown on profile)

**TikTok-style Detail View (click a character from explore):**
- Full-screen image, swipeable left/right to browse other characters
- Floating buttons on right: Chat bubble, Expand, Heart/save, Three-dot menu
- Character name + tagline overlaid at bottom
- Small avatar with pink "+" in bottom-left (follow)
- Bottom bar: "Generate" button (outlined) + "Chat" button (pink, primary)

---

## 3. CHARACTER PROFILE (expanded from card/detail view)

**Popup/Modal view (not full page):**
- Name + age + gender icon (e.g., ♀)
- Tagline ("A flirty porn star who is your lover")
- Row: Profile link | Heart + count | Share button | Flag icon (report)
- Tag pills: "Young Adult", "Busty", "+6 more"
- Image carousel (swipeable, blurred when NSFW for free users — "Want to see more?" + "View Content" CTA)
- Bottom sticky bar: Generate button + Chat button (pink)

---

## 4. IMAGE GENERATION (detailed)

**Mode Selector (modal when clicking "Mode: Presets" button):**
- **Presets** — Design from scratch using presets and prompts (default)
- **Image Edit** — Edit an existing generated image with AI tools

**Main Generate Page (Presets mode):**
- Toggle: Image | Video
- Mode button: "Presets" with sparkle icon
- 2x2 grid of selection cards:
  - Select Character (required, pink border)
  - Pose (optional, dashed border)
  - Background (optional, dashed border)
  - Outfit (optional, dashed border)
- Custom Prompt card (full width, premium feature, diamond icon)
- Advanced section with "new model" badge + gear icon
- Bottom tabs: Images | Videos | Liked (filter + sort icons)

**Each Selector (bottom sheet modal pattern):**
All four selectors use the same UI pattern:
- Title ("Select Pose" / "Select Background" / etc.)
- Search bar ("Search presets...")
- Category tabs (horizontal scroll)
- 3-column thumbnail grid
- First two cards always: "Custom" (premium) + "Create a Preset" (premium)
- Then named presets with actual preview images

**Character Selector:**
- Search: "Search characters..."
- Filters: All dropdown | Sort: Popular · Month | Gender: Any
- "Freeplay" card (silhouettes — generate without specific character)
- Then character thumbnails with names

**Pose Selector — Categories:**
All, My Presets, Community, Aftermath, Body Focus, Group, Intercourse, Oral, Solo, Suggestive
**Pose Presets:** Missionary, Standing, Holding Legs, Doggy Style, Gangbang, etc.

**Background Selector — Categories:**
All, My Presets, Community, Effects, Entertainment
**Background Presets:** Bedroom, Living Room, Hotel, Beach, Pool, Casting Couch, Office, College Classroom, etc.

**Outfit Selector — Categories:**
All, My Presets, Community, Activewear, Costumes, Everyday, Formal, Halloween, Minimal, Underwear, Uniforms
**Outfit Presets:** Naked, Oiled Up, College Uniform, Stockings, Exposed, etc.

---

## 5. VIDEO GENERATION (detailed)

**Mode Selector (modal):**
- **Presets** — Design a video from scratch using presets and prompts
- **Image to Video** — Animate one of your generated images
- **Extend Video** — Continue your video for longer duration
- **Talking** — Generate a talking video with speech and dialogue

**Video Action Selector — Categories (for Presets mode):**
Search: "Search actions..."
Categories: All, Anal, BDSM, Boobs, Couple, Cumshot, Dance, Expression, Fetish, Flirty, Group, Handjob, Kink, Lesbian, Lifestyle, Masturbation, Movement, Oral, Penetration, Romance, Solo, Suggestive, Tease, Toy, Water
**Action Presets:** Custom, POV Missionary, etc. (2-column large preview grid)

---

## 6. CHAT SYSTEM (detailed)

**Chat Header:**
- Back arrow, character avatar (small), character name
- Settings gear icon, image gen icon, voice call icon

**Chat Settings (bottom sheet with multiple sub-pages):**

**Main Settings:**
- Character profile card (avatar, name, age, tagline)
- "View Media" button (pink outline)
- "Call Me" button (phone icon)
- "+ New Chat" button
- Heart + count, creator handle (@username)
- Members section (for group chats)
- Delete (trash icon)

**Sub-pages (each accessible from settings):**

**Writing Style page:**
- Scope toggle: "Current Chat" | "Default" (top right)
- Chat Mode: Roleplay | Texting (experimental)
- AI Model selector:
  - Balanced (default, free): "Fast, smart and spicy"
  - Lively (free): "Less predictable, more variety"
  - Genius (1 coin/msg, premium): "Complex scenes, deep immersion, improved memory"
  - Lively Genius (1 coin/msg, premium): Variety + intelligence
  - Experimental: "New models we're testing"
- Lust Level slider (5 emoji scale): 😒 😐 😊 🔥 💀
  - Description updates: "keeps things clean" → "playful and suggestive" → "maximum intensity"
- Response Length slider: short → balanced → long

**Voice page:**
- Auto-play voice messages: toggle
- Narrate actions in audio: toggle
- Voice selector:
  - BALANCED tier (1 coin per message): ASMR (creator's choice), Aurora, Honey, Hottie
  - ULTRA tier (5 coins per paragraph): Adorable, Adventurer, etc.
  - Each has language tag (en) and play preview button

**Persona page:**
- "Include persona in images" toggle
- Select Character | Create Custom tabs
- "None" option (default — chat as yourself)
- List of user-created personas with edit/delete

**Memory page (all premium):**
- Auto Memory Log: AI auto-extracts key facts from conversation
  - "Start chatting to generate memories"
  - Force regenerate button | Pause button
- Pinned Memories: User manually adds persistent facts
  - "Add persistent memories here"
- Custom Instructions: Additional behavioral rules
  - "Add additional instructions here, e.g., write in..."

---

## 7. CHARACTER BUILDER / MY AI (detailed)

**Entry: "Create Your Dream AI Girl/Guy"**
- Progress stepper at top (connected dots showing current step)

**Step 1: Gender & Style**
- Gender toggle row: Female | Male | Trans
- Two large visual cards: Realistic | Anime (with example character images)
- Two action buttons: "Design with AI" (text prompt auto-build) | "Begin →" (manual)

**Step 2: Ethnicity**
- 4x3 grid of visual face thumbnails:
  - Asian, Black, White, Latina, Arab, Indian, Japanese
  - Fantasy: Elf, Alien, Demon, Angel
  - Custom (premium, paintbrush icon)
- Selected option: pink/gold border + checkmark
- Skin Tone: row of color swatches

**Step 3+: Appearance Details**
- Hair (style, color, length)
- Eyes (color, shape)
- Body (type, height)
- Each uses visual thumbnail grid selectors (same pattern as ethnicity)

**Step 4: Personality**
- Trait selection, speaking style, interests, backstory

**Step 5: Preview & Generate Avatar**

**Step 6: Publish (private/public)**

---

## 8. PROFILE & SETTINGS PAGE

**Profile page layout:**
- Avatar + username + email + "View profile" link
- Coin balance display (icon + number + "dreamcoins" label)
- Subscription status with arrow (→ upgrade page)
- Referral card: "GIVE 1,000 · GET 1,000 — Share the dream, earn coins"
  - "You both get 1,000 coins when they subscribe"
  - "Hit 10 referrals and unlock a 10,000 bonus"
  - Progress bar (0/10 slots)
  - "0 referred" | "10 to go for 10k bonus"
  - "Have a referral code?" link
  - "Invite" button (pink)
- Section links:
  - Personas →
  - Preferences & Notifications →
  - Language →
  - Redeem Code →
  - Support & Feedback →
  - Legal →
  - Account Management →
  - Sign Out

---

## 9. NOTIFICATIONS PAGE

- Header: "Notifications" + "Mark all as read" link
- Grouped by date ("Yesterday")
- Each notification: character avatar, "[Name] sent you a message [time]", preview thumbnail
- Empty state: "You're all caught up!"

---

## 10. REFERRAL SYSTEM

**Two-sided reward:**
- Referrer gets 1,000 coins when referral subscribes
- Referred user also gets 1,000 coins
- Milestone bonus: 10 referrals = 10,000 coin bonus
- Progress bar with 10 slots
- "Invite" button generates shareable link
- "Have a referral code?" input for new users

---

## 11. AFFILIATE PROGRAM (detailed)

**Landing page (/affiliate):**
- Hero: "join the luxxa affiliate program"
- "now accepting new affiliates" badge
- Key stat: "40% revshare or up to $50 CPA on every referred customer"
- Three CTAs: Apply Now → | View Commission Models | Affiliate Login

**Social proof stats (animated, scroll-triggered):**
- 300m+ messages sent
- 50m+ videos and images generated
- 10m+ active users
- #1 EPC adult AI offering on CrakRevenue

**Founder quote section** (we'll write our own version)

**Partner categories ("join the dream team"):**
- Imaginative Creators: "turn your content into cash. videos, streams, posts"
- Social Gurus: "your followers trust you. Instagram, Twitter, etc."
- Expert Advertisers: "proven offers deliver the EPC you need to scale"
- Everyone Else: "email lists, forums, blogs, telegram — we help you monetize"

**Commission Models page:**
- **Revshare (40%):**
  - Earn percentage of revenue from referred users
  - Recurring commissions on ALL purchases
  - Scales with user spending
  - Higher EPC with engaged users
- **CPA (up to $50):**
  - Fixed payout per qualified acquisition
  - Geo-based payouts (Tier 1 countries pay highest: US, UK, CA, AU)
  - Instant commission on signup

**Advanced Tracking & Analytics:**
- Real-time click and conversion tracking
- Detailed earnings reports and forecasts
- Sub-ID tracking for campaign optimization
- API access for advanced integrations

**Dedicated Affiliate Support:**
- Personal affiliate manager for top performers
- Campaign optimization and strategy consulting
- Custom landing pages and creatives
- Priority support via email, Telegram, Discord

**FAQ section:**
- How to get started: sign up, get approved (24hrs), get tracking links + dashboard
- What commission structure: revshare for engaged users, CPA for paid traffic
- When paid: net-15, $100 minimum, PayPal/bank/crypto
- What countries: global, Tier 1 geos earn most
- What traffic accepted: social media, content sites, PPC, email, forums — NOT incentivized/bots
- Marketing materials: banners, landing pages, email templates, social content provided
- Cookie duration: 30-day window, last-click attribution

**Affiliate signup form (external — Everflow platform):**
- General: First name, last name, email, phone
- Company: legal entity type, company name, website/social
- Address: full address fields
- Billing: payment method, tax ID
- Additional: describe advertising methods
- Terms acceptance + Apply button

**For Luxxa:** We'll build our own affiliate dashboard in-app (Phase 7) but can use Everflow or similar for tracking initially. The affiliate landing page should be one of the best-designed pages on the site — it's how we attract partners.

---

## 12. PRICING (simplified — ONE tier recommended)

**OurDream's model (what works):**
- One premium tier, two billing options:
  - Yearly: $9.99/mo ($119.88/yr) — "75% off", +1,000 bonus coins first month
  - Monthly: $19.99/mo — "50% off" (anchored against fake $39.99 "regular" price)
- Scrolling feature banner: "CHAT · PICS · VIDS · CALLS" with diamond icons
- Features included:
  - 1,000 DreamCoins every month (≈200 images, 20 min voice calls, 10 videos)
  - Unlimited messages
  - Unlimited audio messages
  - Image & video generation
  - Voice calls
  - Publish your characters
- "Private & secure · Cancel anytime" trust badge
- Subscribe button (pink, full width)

**Luxxa pricing recommendation:**
Consider simplifying to match. One tier is easier to sell, easier to build, higher conversion. Can always add tiers later. Adjust our numbers:
- Yearly: $9.99/mo → 1,000 LuxxaCoins/month + all features
- Monthly: $19.99/mo → same
- Keep free tier: browse, limited chat, daily claim (50 coins), spin wheel
- Keep coin packs for power users who burn through coins fast

---

## 13. FEED & COMMUNITY PAGES

**Feed (route: /feed):**
- TikTok-style vertical scroll of community-published content
- Users can publish their generated images/videos to the feed
- Like, comment, share functionality
- Character tag links back to profile

**Community (route: /community):**
- Social hub — creator profiles, top creators, trending content
- Forum/discussion elements (later phase)

---

## 14. PRESET SYSTEM ARCHITECTURE

Every selector (poses, outfits, backgrounds, actions) follows the same pattern:

**Database: presets table with categories**
```
- id, category ('pose'|'outfit'|'background'|'action'), 
- subcategory (the tab name: 'Solo', 'Group', 'Intercourse', etc.)
- name, thumbnail_url, prompt_fragment
- is_premium (boolean), creator_id (null for official)
- type ('image'|'video'|'both')
- times_used, sort_order, is_active
```

**Three sources per selector:**
1. Official presets (Luxxa-created, shown by default)
2. My Presets (user's custom presets, premium feature)
3. Community (published by other users, premium to create)

**Each preset contains a prompt_fragment** — when selected, this text gets appended to the generation prompt. Example: selecting "Beach" background adds "on a beautiful tropical beach, clear blue water, sunny day" to the prompt.

---

## 15. DESIGN NOTES — LUXXA DIFFERENTIATION

**OurDream uses:** Black/dark gray backgrounds, hot pink (#FF69B4) accents, pink CTA buttons, white text. It works but is very "generic adult site."

**Luxxa should feel different:**
- Background: Near-black with warm undertone (#0A0A0F)
- Surface: Dark charcoal (#14141F)
- Primary accent: Deep rose (#C2506A) — similar warmth to OurDream's pink but more sophisticated, less "Barbie"
- Secondary accent: Warm gold (#D4A853) — for premium/upgrade elements, coin displays, special badges
- Text: Off-white (#F0EDE6), muted gray (#8A8692) for secondary
- Typography: Playfair Display (serif) for headers = luxury feel. DM Sans for body = clean and modern
- Animations: Smooth, tasteful. Floating elements like OurDream's $ and hearts are good — but use gold coins and subtle sparkles instead of pink hearts
- Cards: Subtle warm border glow on hover, not pink outlines
- Buttons: Rose for primary CTAs, gold for premium/upgrade, outlined for secondary
- Overall vibe: "Premium nightclub" not "teenage bedroom"

**Key UI patterns to replicate from OurDream (in Luxxa's style):**
- Bottom sheet modals for selectors (not separate pages)
- 3-column thumbnail grids for presets
- Floating action buttons on detail views
- Horizontal scrolling category tabs
- Progress stepper for multi-step flows
- Emoji sliders for subjective settings (lust level)
- Animated background elements (coins, sparkles) on premium/affiliate pages
