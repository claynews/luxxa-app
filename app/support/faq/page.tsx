"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Search, ChevronDown } from "lucide-react";

const FAQ_SECTIONS = [
  {
    title: "Payments & Billing",
    items: [
      { q: "How do LuxxaCoins work?", a: "LuxxaCoins are the in-app currency used for image generation, video generation, and premium chat features. You earn free coins daily and can purchase more through our coin packs or subscriptions." },
      { q: "What payment methods do you accept?", a: "We accept all major credit and debit cards (Visa, Mastercard, Amex) through our secure Stripe payment processor. We do not store your card details on our servers." },
      { q: "How do subscriptions work?", a: "Subscriptions give you a monthly coin allowance plus premium features like priority generation and unlimited chat. You can choose monthly or yearly billing. Cancel anytime from your profile settings." },
      { q: "Can I get a refund?", a: "We offer refunds within 48 hours of purchase for unused coin packs. Subscription refunds are prorated. See our Refund Policy for full details." },
      { q: "Why was I charged twice?", a: "Duplicate charges are rare but can happen during network issues. Check your transaction history in your profile. If you see a duplicate, contact support and we'll resolve it within 24 hours." },
      { q: "Do coins expire?", a: "No. Purchased coins never expire. Free daily coins and bonus coins also have no expiration date." },
      { q: "How do I cancel my subscription?", a: "Go to Profile → Settings → Manage Subscription. You can cancel anytime and keep access until the end of your billing period." },
    ],
  },
  {
    title: "Account & Login",
    items: [
      { q: "How do I create an account?", a: "Click 'Sign In' in the top right corner. You can sign up with Google or create an account with your email and password. You must be 18+ to use Luxxa." },
      { q: "I forgot my password. How do I reset it?", a: "On the sign-in page, click 'Forgot Password' and enter your email. You'll receive a reset link within a few minutes. Check your spam folder if you don't see it." },
      { q: "Can I use Luxxa without an account?", a: "Yes! You can browse characters, explore the platform, and even generate a few images with free coins — all without signing up. Creating an account unlocks chat, saved history, and more features." },
      { q: "How do I delete my account?", a: "Contact support with your account email and we'll process the deletion within 72 hours. All your data, generations, and conversations will be permanently removed." },
      { q: "Is my data private?", a: "Absolutely. Your conversations, generated images, and personal data are private by default. We never share your data with third parties. See our Privacy Policy for details." },
    ],
  },
  {
    title: "Generation Quality",
    items: [
      { q: "Why do my images look blurry or low quality?", a: "Image quality depends on the prompt and selected settings. Try being more specific in your descriptions, use a character with a detailed profile, and make sure you're selecting appropriate poses and settings." },
      { q: "How can I get better results?", a: "Use descriptive prompts with specific details about clothing, setting, lighting, and mood. Selecting a pose helps guide the composition. Premium users get access to higher-quality generation settings." },
      { q: "Why does my character look different each time?", a: "AI generation has natural variation. Each image is unique. Using the same character profile ensures consistency in features like hair color, eye color, and body type, but poses and expressions will vary." },
      { q: "How long does generation take?", a: "Image generation typically takes 15-30 seconds. Video generation takes 60-90 seconds. During peak hours, times may be slightly longer due to GPU demand." },
    ],
  },
  {
    title: "Features & Products",
    items: [
      { q: "What is the Character Creator?", a: "The Character Creator lets you build your own custom AI companion from scratch. Choose ethnicity, body type, personality, occupation, and more. Your character gets a unique AI-generated avatar and can be used in chat and generation." },
      { q: "Can I chat with characters?", a: "Yes! Each character has a unique personality and conversation style. Chat is powered by advanced AI models that respond naturally and remember context within your conversation." },
      { q: "What video generation options are available?", a: "You can generate short video clips from text descriptions or animate existing images. Choose from preset actions like dancing, walking, or custom animations. Video generation costs 20 coins per clip." },
      { q: "What is the Feed?", a: "The Feed is a social feature where community-generated content is shared. Browse popular creations, get inspired, and discover new characters and styles from other users." },
    ],
  },
  {
    title: "Moderation & Safety",
    items: [
      { q: "What content is prohibited?", a: "Content involving minors, non-consensual scenarios, extreme violence, and illegal activities is strictly prohibited. Our automated systems and human review team actively moderate all generated content. See our Prohibited Content Policy." },
      { q: "How do I report inappropriate content?", a: "Use the report button on any content card, or contact support with details. We review all reports within 24 hours and take action according to our Content Moderation Policy." },
      { q: "Can my account be banned?", a: "Accounts that violate our Terms of Service or content policies may be suspended or permanently banned. First-time minor violations typically receive a warning. Serious violations result in immediate termination." },
    ],
  },
];

export default function FAQPage() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return FAQ_SECTIONS;
    const q = search.toLowerCase();
    return FAQ_SECTIONS.map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      ),
    })).filter((section) => section.items.length > 0);
  }, [search]);

  function toggleItem(key: string) {
    setOpenIndex(openIndex === key ? null : key);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/support" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />Support
      </Link>

      <h1 className="text-3xl font-bold font-display mb-2">FAQ & Help Center</h1>
      <p className="text-sm text-text-muted mb-6">Find answers to common questions about Luxxa.</p>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Search for help..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-surface border border-white/[0.06] rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-gold/40 transition-colors"
        />
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-sm text-text-muted">No results found for &ldquo;{search}&rdquo;</p>
          <p className="text-xs text-text-muted/50 mt-1">Try different keywords or browse the categories below.</p>
        </div>
      )}

      {/* Sections */}
      <div className="space-y-6">
        {filtered.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs text-text-muted uppercase tracking-wider mb-3 px-1">{section.title}</h2>
            <div className="rounded-card bg-surface border border-white/[0.06] overflow-hidden divide-y divide-white/[0.04]">
              {section.items.map((item) => {
                const key = `${section.title}-${item.q}`;
                const isOpen = openIndex === key;
                return (
                  <button
                    key={key}
                    onClick={() => toggleItem(key)}
                    className="w-full text-left px-5 py-4 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-text-primary">{item.q}</p>
                      <ChevronDown className={`w-4 h-4 text-text-muted/40 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </div>
                    {isOpen && (
                      <p className="text-sm text-text-muted mt-3 leading-relaxed animate-fade-in">{item.a}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Still need help? */}
      <div className="text-center mt-10 pb-4">
        <p className="text-sm text-text-muted mb-2">Still have questions?</p>
        <Link href="/support" className="text-sm text-rose hover:text-rose-hover transition-colors">
          Contact Support →
        </Link>
      </div>
    </div>
  );
}
