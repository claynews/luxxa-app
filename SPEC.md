# LUXXA — Product Specification v2
> Last updated: April 9, 2026
> Status: Phase 1 — Core Shell

---

## Product Vision
Luxxa is the ultimate AI companion and content generation platform — combining the best of OurDream.ai (deep character creation, immersive chat, multimedia generation) and Playbox.com (template marketplace, video action presets, community content) into a single premium experience. Fully uncensored. Premium dark UI. Content-first — no marketing funnel landing page.

**Key differentiators from competitors:**
- Better UI than OurDream (which is flashy but cluttered) and Playbox (which is functional but generic)
- Unified experience: chat, image gen, video gen, character builder all in one platform
- Template marketplace where creators earn LuxxaCoins
- More generous free tier to hook users, then upsell through coin economy
- Voice via ElevenLabs (better quality than OurDream's "robotic" voice)

---

## UX Architecture

### Navigation Model
**NOT a traditional top nav.** Uses a hybrid approach:

**Top Bar (always visible):**
- Luxxa logo (left) — clicks to home/explore
- Search bar (center) — search characters, templates, creators
- LuxxaCoin balance with icon (right) — clicks to /wallet
- User avatar (right) — clicks to open **Profile Dropdown**

**Profile Dropdown (slides down or right panel):**
- My Companions (list of user's characters)
- My Gallery (saved generations)
- Create AI (→ /create)
- Chat (→ recent chats list)
- Wallet (→ /wallet)
- Daily Rewards (→ /rewards)
- Settings
- Sign Out

**Bottom Tab Bar (mobile only):**
- Explore | Generate | Chat | My AI | More

### Landing Page = Explore Page (Route: `/`)
**Content-first. No hero section. No "Sign up now" funnel.** User lands directly on browsable content.

**Layout:**
- **Filter tabs at top:** All | Trending | New | Realistic | Anime | Templates | Videos
- **Content grid below:** Mix of:
  - Character cards (companion profiles — click → profile page)
  - Template cards (video templates from Playbox model — shows looping video preview)
  - Featured creator spotlights (small horizontal scroll section)
- **Each card shows:** Thumbnail (image or looping video), character/template name, tags, rating/hearts, creator name
- **Infinite scroll** — no pagination
- **Hover effect:** Subtle scale(1.02), warm glow border, card lifts slightly
- **Click behavior:** Characters → profile page. Templates → generate page pre-loaded with that template.

### Character Profile Page (Route: `/profile/[id]`)
**Like an Instagram profile for an AI companion.**

**Layout:**
- **Hero section:** Large cover image of character, blurred background
- **Character info panel:** Avatar, name, tagline, personality tags (pills), creator credit
- **Action buttons:** "Chat" (primary gold), "Generate" (secondary), "Save" (heart icon)
- **Stats row:** Total chats, total generations, rating, created date
- **Tab bar below:** Gallery | About | Reviews
  - Gallery tab: Grid of generated images/videos for this character
  - About tab: Full bio, personality traits, speaking style, interests
  - Reviews tab: User ratings and comments

### Image Generator Page (Route: `/generate/image`)
**OurDream-style flow — visual selection, not text forms.**

**Step-by-step flow (all on one scrollable page, not separate steps):**

1. **Toggle: Image / Video** (top of page — switches between image and video gen)

2. **Select Character** (REQUIRED)
   - Grid of character thumbnails (user's own + public characters)
   - "Create New" card at the start
   - Search/filter by name or tag
   - Selected character highlighted with gold border

3. **Select Pose / Action** (OPTIONAL)
   - Grid of pose thumbnail previews (visual, not text!)
   - Categories: Standing, Sitting, Lying Down, Action, Selfie, Portrait, Custom
   - Each shows a silhouette/example image of the pose
   - "Custom" option opens a text input for free-form prompt

4. **Select Outfit** (OPTIONAL)
   - Grid of outfit thumbnail previews
   - Categories: Casual, Formal, Swimwear, Lingerie, Fantasy, Sporty, None, Custom
   - Each shows a visual reference

5. **Select Background** (OPTIONAL)
   - Grid of background thumbnail previews
   - Categories: Bedroom, Beach, City Night, Studio, Nature, Fantasy, Pool, Custom
   - Each shows an actual background image

6. **Style & Quality**
   - Style toggle: Realistic / Anime / Artistic
   - Quality: Standard (10 coins) / HD (25 coins) / Ultra (50 coins)
   - Count: 1 image / 2 images / 4 images (price multiplied)
   - Aspect ratio: Portrait / Square / Landscape

7. **Generate Button**
   - Shows coin cost clearly: "Generate — 25 LuxxaCoins"
   - Loading state: Animated shimmer/pulse on a placeholder card
   - Generation time: Target 10-15 seconds
   - Result: Images appear in a grid below the generate button
   - Each result has: Save to Gallery, Download, Share, Regenerate, Edit buttons

**CRITICAL: Preset thumbnail images for poses, outfits, and backgrounds.**
For MVP, use a small set of preview thumbnails:
- 8 pose thumbnails (silhouette style on dark background)
- 8 outfit thumbnails (clothing on mannequin/form style)
- 8 background thumbnails (actual scene images)
These should be stored in Supabase Storage as static assets and seeded in the presets table.

### Video Generator Page (Route: `/generate/video`)
**Same page as image gen but switched to Video tab.**

**Flow:**
1. **Select source image** — From gallery (previously generated) or upload
2. **Select action template** — Playbox-style grid of action presets, each showing a looping video preview:
   - Walk, Dance, Turn Around, Wave, Hair Flip, Smile, Wink, Blow Kiss, Stretch, Custom
3. **Duration:** 3s (50 coins) / 5s (100 coins) / 7s (200 coins)
4. **Generate** — Shows progress bar (video takes 1-3 minutes)
5. **Result:** Video player with Download, Save, Share buttons

### Chat Interface (Route: `/chat/[characterId]`)
**OurDream-style immersive chat. Character-focused, not app-focused.**

**Layout:**
- **Full-screen chat experience** — character's image as blurred/dimmed background
- **Character header:** Avatar (small circle), name, status indicator ("Online"), settings gear icon
- **Message area:** Scrollable bubble chat
  - AI messages: Left-aligned, darker surface bubble, character avatar next to it
  - User messages: Right-aligned, accent-colored bubble
  - Timestamps on hover
  - Typing indicator (animated dots) when AI is responding
- **Input area at bottom:**
  - Text input with placeholder ("Say something...")
  - Send button (gold accent)
  - Camera/image icon — "Generate Image" from conversation context
  - Microphone icon — Voice input (future: ElevenLabs)
  - Plus icon — Opens quick actions: Change outfit, Change scene, Roleplay presets

**Chat Settings (gear icon):**
- Speaking style: Flirty / Sweet / Dominant / Submissive / Sarcastic / Romantic
- Response length: Short / Medium / Long
- Roleplay mode: On/Off
- Voice: On/Off (ElevenLabs integration)
- Memory: View/edit what the AI remembers about this conversation

**Chat is unlimited for all tiers** — this is the engagement hook. Image/video gen from chat costs coins.

### My AI / Character Builder (Route: `/create`)
**Multi-step wizard, OurDream-style.**

**Step 1: Gender & Style**
- Large visual cards: Female / Male / Trans / Non-Binary
- Style: Realistic / Anime
- Each option shows an example preview

**Step 2: Appearance**
- Face: Shape, skin tone, eye color, eye shape
- Hair: Style, color, length
- Body: Type (petite, athletic, curvy, muscular, etc.), height
- Each option is a visual selector (grid of thumbnail previews, NOT dropdowns)
- Live preview panel on the right (or top on mobile) updates as you select

**Step 3: Personality**
- Trait grid: Select 3-5 traits from pills (Flirty, Caring, Dominant, Shy, Adventurous, Intellectual, Playful, Mysterious, Nurturing, Bold, etc.)
- Speaking style: Casual / Formal / Playful / Seductive / Poetic
- Interests: Select from grid (Art, Music, Gaming, Fitness, Travel, Cooking, etc.)
- Backstory: Text area for custom backstory

**Step 4: Preview & Generate**
- Shows summary card of all selections
- "Generate Avatar" button — creates initial character image using ComfyUI
- Preview the avatar, regenerate if not happy
- Name your character, write a tagline

**Step 5: Publish**
- Private (only you) or Public (discoverable by others)
- If public: appears in explore page

### Wallet Page (Route: `/wallet`)
- Current LuxxaCoin balance (large, centered)
- Quick-buy buttons: 500 ($4.99), 1500 ($12.99), 5000 ($39.99), 15000 ($99.99)
- Subscription upgrade cards
- Transaction history table

### Daily Rewards Page (Route: `/rewards`)
- **Daily Claim:** Big button, awards 50 coins, 24hr cooldown with countdown timer
- **Spin Wheel:** Animated wheel (CSS/Canvas), prizes: 10/25/50/100/250/500 coins, 24hr cooldown
- **Streak Bonus:** (future) Consecutive daily claims multiply rewards

### Marketplace (Route: `/marketplace`)
- Grid of user-created templates, characters, prompt presets
- Each card: Preview, title, creator, times used, coin price
- Creator earnings when templates used
- Featured/trending section

---

## Database Schema — Phase 1

```sql
create table public.profiles (
  id uuid references auth.users primary key,
  username text unique,
  display_name text,
  avatar_url text,
  coin_balance integer default 0,
  subscription_tier text default 'free',
  referral_code text unique,
  referred_by uuid references public.profiles(id),
  is_creator boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.characters (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references public.profiles(id),
  name text not null,
  tagline text,
  bio text,
  personality jsonb,
  appearance jsonb,
  avatar_url text,
  cover_url text,
  tags text[],
  is_public boolean default true,
  is_official boolean default false,
  total_chats integer default 0,
  total_generations integer default 0,
  rating numeric(3,2) default 0,
  created_at timestamptz default now()
);

create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  character_id uuid references public.characters(id),
  user_id uuid references public.profiles(id),
  media_type text not null,
  url text not null,
  thumbnail_url text,
  prompt text,
  settings jsonb,
  is_public boolean default false,
  created_at timestamptz default now()
);

create table public.presets (
  id uuid primary key default gen_random_uuid(),
  category text not null, -- 'pose', 'outfit', 'background', 'action'
  name text not null,
  thumbnail_url text not null,
  prompt_fragment text,
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table public.templates (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references public.profiles(id),
  title text not null,
  description text,
  preview_url text,
  media_type text not null,
  preset_config jsonb,
  times_used integer default 0,
  coin_price integer default 0,
  is_featured boolean default false,
  created_at timestamptz default now()
);
```

---

## Pricing Reference

**LuxxaCoin Packs:**
| Pack | Price | Coins | Bonus |
|------|-------|-------|-------|
| Starter | $4.99 | 500 | — |
| Popular | $12.99 | 1,500 | — |
| Value | $39.99 | 5,000 | +500 bonus |
| Ultimate | $99.99 | 15,000 | +2,000 bonus |

**Subscriptions:**
| Tier | Price/mo | Monthly Coins | Key Features |
|------|----------|---------------|--------------|
| Free | $0 | 50/day claim | Browse, limited chat, daily spin |
| Basic | $9.99 | 2,000 | Faster gen, customization, unlimited chat |
| Pro | $24.99 | 6,000 | Priority queue, video gen, full builder, voice |
| Premium | $49.99 | 15,000 | Unlimited gens, early access, creator tools |

**Generation Costs:**
| Action | Coins |
|--------|-------|
| Image — Standard | 10 |
| Image — HD | 25 |
| Image — Ultra | 50 |
| Video — 3s | 50 |
| Video — 5s | 100 |
| Video — 7s | 200 |
| Chat | Free |
| Character creation | Free |

---

## External Services

| Service | Purpose | Status |
|---------|---------|--------|
| Supabase | Database, auth, storage | Connected |
| Vercel | Frontend hosting | Connected |
| Stripe | Payments | Connected |
| GitHub | Repo | Connected |
| RunPod | GPU inference | Phase 3 |
| OpenRouter | Chat AI (DeepSeek) | Phase 5 |
| ElevenLabs | Voice | Phase 7 |
| CivitAI | Model downloads | Phase 3 |

---

## Notes for Claude Code
- Read CLAUDE.md BEFORE every task
- Only build deliverables for the current phase
- Build one feature at a time, verify, then move on
- Show plan in plain English before writing code
- Follow design system: dark bg (#0A0A0F), gold (#D4A853), rose (#C2506A), Playfair + DM Sans
- Use real placeholder images from Unsplash/Pexels — not gray boxes
- Mark deliverables done: `- [ ]` → `- [x]`
- If feature depends on later phase, use working placeholder (not "coming soon")
- Explain what you changed in plain English after each task
