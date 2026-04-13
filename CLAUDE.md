# LUXXA — AI Companion Platform

## What This Is
Luxxa is a premium AI companion platform with uncensored image generation, video generation, AI chat, and character customization. Think OurDream.ai meets Playbox.com — but better UX, better design, and a real business behind it.

**Live URL:** luxxa.ai (Vercel)
**Repo:** GitHub — luxxa-app
**Owner:** Dylan (non-developer, approves all changes)

## Tech Stack
- **Framework:** Next.js 14.2 (App Router)
- **Styling:** Tailwind CSS + custom design system (NO purple gradients, NO generic AI slop)
- **Auth:** NextAuth.js v4 (Google, Discord) + Supabase Auth
- **Database:** Supabase (Postgres + Auth + Storage)
- **Payments:** Stripe (subscriptions + one-time coin packs)
- **Image Gen:** ComfyUI on RunPod (CivitAI SDXL models + LoRAs)
- **Video Gen:** WAN 2.2 on RunPod via ComfyUI
- **Chat AI:** OpenRouter (uncensored models)
- **Hosting:** Vercel (frontend) + RunPod (GPU inference)
- **State:** Zustand for client state, React Query for server state
- **Icons:** Lucide React

## Architecture Rules
- App Router only. No pages/ directory.
- All API routes go in `app/api/[feature]/route.ts`
- All components go in `components/[feature]/ComponentName.tsx`
- All Supabase queries go through `lib/supabase/` — never inline
- Environment variables in `.env.local`, referenced via `lib/env.ts` with validation
- NO `any` types. Use proper TypeScript throughout.
- NO inline styles. Tailwind only.
- Server Components by default. Add `'use client'` only when needed.

## Current File Structure (as built)
```
luxxa-app/
├── app/
│   ├── layout.tsx              # Root layout (nav, sidebar, auth provider, fonts)
│   ├── page.tsx                # Landing = Explore page (content-first)
│   ├── globals.css             # Tailwind + custom CSS vars + design tokens
│   ├── affiliate/page.tsx      # Affiliate program landing page
│   ├── auth/
│   │   ├── page.tsx            # Auth/login page (Google + Discord OAuth)
│   │   └── callback/route.ts   # OAuth callback handler
│   ├── characters/[id]/page.tsx # Character profile page
│   ├── chat/
│   │   ├── page.tsx            # Chat list (all conversations)
│   │   └── [characterId]/page.tsx # Chat conversation with character
│   ├── community/page.tsx      # Community hub
│   ├── create/page.tsx         # Character builder wizard
│   ├── feed/page.tsx           # TikTok-style content feed
│   ├── generate/page.tsx       # Image + video generation (unified page)
│   ├── legal/
│   │   ├── page.tsx            # Legal index
│   │   └── [slug]/page.tsx     # Individual legal pages (terms, privacy, etc.)
│   ├── my-ai/page.tsx          # User's created characters
│   ├── notifications/page.tsx  # Notification center
│   ├── pricing/page.tsx        # Subscription plans + coin packs
│   ├── profile/
│   │   ├── page.tsx            # User's own profile + settings
│   │   └── [id]/page.tsx       # Public user profile
│   ├── support/
│   │   ├── page.tsx            # Support hub
│   │   ├── faq/page.tsx        # FAQ
│   │   └── feedback/page.tsx   # Feedback form
│   └── api/
│       ├── auth/[...nextauth]/route.ts  # NextAuth config
│       ├── chat/send/route.ts           # Chat message API
│       ├── generate/
│       │   ├── image/route.ts           # Image generation API (RunPod)
│       │   └── video/route.ts           # Video generation API (RunPod)
│       └── stripe/
│           ├── checkout/route.ts        # Stripe checkout session
│           └── webhook/route.ts         # Stripe webhook handler
├── components/
│   ├── character/
│   │   └── CharacterCard.tsx    # Character card for explore grid
│   ├── chat/
│   │   ├── ChatListPanel.tsx    # Conversation list sidebar
│   │   ├── ChatMessage.tsx      # Individual message bubble
│   │   ├── ChatSettingsPanel.tsx # Chat settings bottom sheet
│   │   ├── CoinBalanceBar.tsx   # Coin balance display in chat
│   │   ├── SuggestedReplies.tsx # Quick reply suggestions
│   │   └── TypingIndicator.tsx  # AI typing animation
│   ├── explore/
│   │   ├── ExploreContent.tsx   # Main explore grid + logic
│   │   ├── FilterDropdowns.tsx  # Gender/style/age filters
│   │   └── FilterTabs.tsx       # Category tab bar
│   ├── generate/
│   │   ├── CharacterSelector.tsx # Character picker for generation
│   │   ├── ImageLightbox.tsx    # Fullscreen image viewer
│   │   ├── PresetSelector.tsx   # Pose/outfit/background selector
│   │   ├── SelectFilesBar.tsx   # Selected files display bar
│   │   └── VideoGenerateTab.tsx # Video generation UI
│   ├── layout/
│   │   ├── MobileTabBar.tsx     # Bottom tab bar (mobile)
│   │   ├── Navbar.tsx           # Top navigation bar
│   │   ├── ProfileDropdown.tsx  # User menu dropdown
│   │   └── Sidebar.tsx          # Hamburger slide-out sidebar
│   ├── modals/
│   │   ├── DailyLimitModal.tsx  # Daily generation limit warning
│   │   └── NotEnoughCoinsModal.tsx # Insufficient coins modal
│   ├── providers/
│   │   └── Providers.tsx        # React Query + session providers
│   └── ui/
│       ├── AuthNudge.tsx        # Auth prompt for unauthenticated users
│       ├── BottomSheet.tsx      # Reusable bottom sheet modal
│       ├── CoinAnimation.tsx    # Coin earning animation
│       ├── DailyLoginToast.tsx  # Daily login reward toast
│       └── LowBalanceBanner.tsx # Low coin balance warning
├── lib/
│   ├── auth.ts                  # Auth helper utilities
│   ├── auth/
│   │   └── AuthContext.tsx      # Auth context provider
│   ├── characters.ts            # Character data helpers
│   ├── comfyui-workflow.ts      # ComfyUI workflow builder
│   ├── env.ts                   # Environment variable validation
│   ├── openrouter/
│   │   └── chat.ts              # OpenRouter chat API client
│   ├── runpod/
│   │   └── client.ts            # RunPod serverless API client
│   ├── stripe-config.ts         # Stripe product/price config
│   ├── supabase/
│   │   ├── client.ts            # Browser Supabase client
│   │   ├── middleware.ts        # Supabase auth middleware
│   │   └── server.ts            # Server-side Supabase client
│   ├── settings.ts              # App settings/constants
│   ├── outfits.ts               # Outfit preset data
│   ├── poses.ts                 # Pose preset data
│   ├── video-actions.ts         # Video action preset data
│   ├── hooks/
│   │   └── useWallet.ts         # Wallet/coin balance hook
│   └── data/
│       ├── seed-characters.ts   # Seed character definitions (12 characters)
│       ├── seed-presets.ts      # Seed preset definitions
│       ├── character-greetings.ts # Character greeting messages
│       ├── chat-store.ts        # Zustand chat state store
│       ├── custom-characters.ts # Custom character management
│       ├── gallery-store.ts     # Zustand gallery state store
│       ├── wallet.ts            # Wallet state management
│       └── wizard-options.ts    # Character builder wizard options
├── types/
│   └── database.ts              # Supabase database types
├── middleware.ts                 # Next.js middleware (auth + Supabase)
├── public/
│   └── avatars/                 # 12 character avatar images (PNG)
│       ├── brooke.png, carmen.png, diane.png, evelyn.png
│       ├── jade.png, kira.png, luna.png, mia.png
│       ├── natasha.png, serena.png, sophie.png, valentina.png
├── tailwind.config.ts           # Tailwind config + design tokens
├── SPEC.md                      # Product specification
├── ADDENDUM.md                  # Detailed feature reference
└── CLAUDE.md                    # This file
```

## Design System — CRITICAL
This app must NOT look like vibe-coded AI slop. No purple gradients. No generic glassmorphism. No Inter/Roboto fonts.

**Aesthetic:** Dark, premium, sensual. Think high-end nightlife brand meets modern SaaS.
- **Background:** Near-black (#0A0A0F) with subtle warm undertones
- **Surface:** Dark charcoal (#14141F) for cards and panels
- **Accent Primary:** Warm gold/amber (#D4A853) — luxury, premium feel
- **Accent Secondary:** Deep rose (#C2506A) — sensual, bold
- **Text Primary:** Off-white (#F0EDE6)
- **Text Secondary:** Muted (#8A8692)
- **Typography:** Display: "Playfair Display" (serif) for headers. Body: "DM Sans" — clean, modern, NOT generic
- **Border radius:** Subtle (8px cards, 6px buttons) — not bubbly
- **Animations:** Smooth, tasteful micro-interactions. No bounce. No jelly. Ease-out transitions, subtle scale on hover, fade-in on scroll.
- **Cards:** Subtle border (1px rgba white 0.06), slight shadow, no heavy glassmorphism
- **Images:** Always cover-fit, slight warm overlay on thumbnails

## How We Work
1. **I (Dylan) give you a task.** It will reference a phase from SPEC.md.
2. **You plan first.** Show me what files you'll create/modify and why. Wait for approval.
3. **You implement in focused batches.** One feature at a time. Not everything at once.
4. **You verify.** Run the dev server, check for errors. If something breaks, fix it before moving on.
5. **You show me.** Describe what changed and what to test.

## NEVER Do This
- Never rewrite files that aren't part of the current task
- Never install packages without telling me why
- Never change the design system colors/fonts without approval
- Never create placeholder/dummy UI that says "coming soon" — either build it or leave it out
- Never use `console.log` in production code (use a logger utility)
- Never hardcode API keys, URLs, or secrets
- Never create multiple files when one would work
- Never write 500+ line files — split into components
- Never ignore TypeScript errors

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build (run before committing)
- `npm run lint` — ESLint check
- `npx supabase db push` — Push migrations
- `npx supabase gen types typescript` — Regenerate Supabase types

## Current Phase
Phase 1 (Core Shell) is complete. All routes, components, and API endpoints are built and building cleanly. Check SPEC.md for full phase details and ADDENDUM.md for detailed feature reference.

## When Compacting
Preserve: current phase, list of completed files, any active bugs, and the design system rules above.
