'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles, Check, ChevronDown, MessageSquare, Image, Users, Trophy,
  Palette, Megaphone, BarChart3, Globe, Percent, DollarSign, Headphones,
  ArrowRight,
} from 'lucide-react';

const stats = [
  { value: '300M+', label: 'Messages Sent', icon: MessageSquare },
  { value: '50M+', label: 'Images Generated', icon: Image },
  { value: '10M+', label: 'Active Users', icon: Users },
  { value: '#1', label: 'EPC in Adult AI', icon: Trophy },
];

const partners = [
  { icon: Palette, title: 'Creators & Artists', body: 'Monetize your audience by recommending the most powerful AI art platform on the market. Custom landing pages and promo assets included.' },
  { icon: Megaphone, title: 'Influencers & Media Buyers', body: 'High-converting funnels, proven creatives, and dedicated tracking links. Scale campaigns across social, search, and native channels.' },
  { icon: BarChart3, title: 'Review Sites & Bloggers', body: 'Get exclusive first-look access to new features, priority API keys for testing, and competitive affiliate payouts for editorial content.' },
  { icon: Globe, title: 'Communities & Platforms', body: 'White-label integration options, bulk discount codes, and co-marketing opportunities for Discord servers, forums, and niche platforms.' },
];

const revshareFeatures = [
  'Lifetime revenue share on all referred users',
  '40% of every subscription payment',
  'Includes renewals and upgrades',
  'Monthly payouts via wire, crypto, or PayPal',
  'No earnings cap — scale without limits',
  'Real-time dashboard with full transparency',
];

const cpaFeatures = [
  'Up to $50 per qualified signup',
  'Tiered payouts based on volume',
  'Fast 7-day payment cycles',
  'Dedicated account manager at 50+ leads/mo',
  'Custom landing pages for top performers',
  'Bonus payouts for high-quality traffic',
];

const trackingPoints = [
  'Real-time conversion tracking with sub-ID support',
  'Multi-touch attribution across devices',
  'Postback URL and server-to-server integration',
  'Exportable reports with granular breakdowns',
];

const supportPoints = [
  'Dedicated affiliate manager for all partners',
  'Private Telegram and Discord channels',
  'Weekly optimization calls for top earners',
  'Custom creatives and landing pages on request',
];

const faqs = [
  { q: 'How do I get started?', a: 'Fill out the application form below. Our team reviews every application within 24 hours. Once approved, you\'ll get access to your affiliate dashboard with tracking links, creatives, and reporting tools.' },
  { q: 'What commission model should I choose?', a: 'Revenue Share is ideal if you drive long-term subscribers — you earn 40% on every payment, forever. CPA is better for high-volume traffic sources where you want a flat payout per conversion. You can switch models at any time.' },
  { q: 'When and how do I get paid?', a: 'RevShare affiliates are paid monthly, net-30. CPA affiliates are paid weekly, net-7. We support PayPal, wire transfer, and cryptocurrency (USDT/USDC). Minimum payout threshold is $100.' },
  { q: 'Is there a minimum traffic requirement?', a: 'No. We welcome affiliates of all sizes. Whether you have a blog with 100 readers or a channel with 1M followers, we have a program tier that fits.' },
  { q: 'Do you provide creatives and landing pages?', a: 'Yes. Every affiliate gets access to a library of banners, video ads, email templates, and pre-built landing pages. Top performers can request custom creatives from our design team.' },
  { q: 'What\'s the cookie duration?', a: '90-day cookie window. If a user clicks your link and converts within 90 days, you get credit — even if they visit multiple times before signing up.' },
  { q: 'Can I promote Luxxa on adult traffic sources?', a: 'Yes. We accept traffic from all legal sources including adult networks, social media, search, native, email, and push. We do not accept incentivized or fraudulent traffic.' },
];

export default function AffiliatePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    website: '', source: '', message: '', agree: false,
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.email || !form.agree) return;
    console.log('Affiliate application:', form);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F0EDE6]" style={{ scrollBehavior: 'smooth' }}>
      {/* TOP BAR */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#0A0A0F]/95 backdrop-blur-sm border-b border-white/[0.06] flex items-center justify-between px-6 lg:px-12">
        <span className="font-display text-2xl font-bold text-[#D4A853] tracking-wide">LUXXA</span>
        <Link href="/" className="flex items-center gap-1.5 text-sm text-[#8A8692] hover:text-[#F0EDE6] transition-colors">
          Back to App <ArrowRight className="w-4 h-4" />
        </Link>
      </header>

      {/* SECTION A — HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4A853]/40 text-[#D4A853] text-sm mb-8">
          <Sparkles className="w-4 h-4" />
          NOW ACCEPTING NEW AFFILIATES
        </div>
        <h1 className="font-display text-3xl lg:text-5xl font-bold leading-tight max-w-3xl mb-6">
          Join the Luxxa Affiliate Program
        </h1>
        <p className="text-[#8A8692] text-lg lg:text-xl max-w-2xl mb-10">
          40% revshare or up to $50 CPA on every referred customer
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={() => scrollTo('apply')} className="bg-[#C2506A] hover:bg-[#C2506A]/90 text-white px-8 py-4 rounded-lg font-bold transition-colors flex items-center gap-2">
            Apply Now <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => scrollTo('commissions')} className="border border-[#D4A853] text-[#D4A853] hover:bg-[#D4A853]/10 px-8 py-4 rounded-lg font-bold transition-colors">
            View Commission Models
          </button>
          <button onClick={() => alert('Coming soon')} className="border border-[#8A8692] text-[#8A8692] opacity-60 px-8 py-4 rounded-lg font-bold transition-colors">
            Affiliate Login
          </button>
        </div>
      </section>

      {/* SECTION B — STATS */}
      <section className="bg-[#14141F] py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="border-t-2 border-[#D4A853] bg-[#0A0A0F]/40 p-6 text-center rounded-b-lg">
              <s.icon className="w-6 h-6 text-[#D4A853] mx-auto mb-3" />
              <div className="font-display text-4xl text-[#D4A853] font-bold">{s.value}</div>
              <div className="text-sm text-[#8A8692] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION C — QUOTE */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center relative">
          <hr className="w-1/2 mx-auto border-[#D4A853]/20 mb-12" />
          <span className="font-display text-[120px] text-[#D4A853]/20 absolute -top-8 left-0 leading-none select-none">&ldquo;</span>
          <p className="font-display italic text-xl lg:text-2xl leading-relaxed mb-6 relative z-10">
            We built Luxxa to be the most creator-friendly AI platform in the world. Our affiliates aren&apos;t just partners — they&apos;re the backbone of our growth.
          </p>
          <p className="text-[#8A8692] text-right">— The Luxxa Team</p>
          <hr className="w-1/2 mx-auto border-[#D4A853]/20 mt-12" />
        </div>
      </section>

      {/* SECTION D — PARTNER CATEGORIES */}
      <section className="py-20 px-6">
        <h2 className="font-display text-3xl font-bold text-center mb-12 flex items-center justify-center gap-3">
          <Sparkles className="w-6 h-6 text-[#D4A853]" />
          Join the Dream Team
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((p) => (
            <div key={p.title} className="bg-[#14141F] border border-white/[0.06] rounded-xl p-8 hover:border-[#D4A853]/30 hover:scale-[1.02] transition-all duration-300">
              <p.icon className="w-10 h-10 text-[#D4A853] mb-4" />
              <h3 className="font-display text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-[#8A8692] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION E — COMMISSION MODELS */}
      <section id="commissions" className="py-20 px-6">
        <h2 className="font-display text-3xl font-bold text-center mb-12">Commission Models</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* RevShare */}
          <div className="bg-[#14141F] border-t-4 border-[#D4A853] rounded-xl p-10">
            <div className="flex items-center gap-2 mb-2">
              <Percent className="w-5 h-5 text-[#D4A853]" />
              <span className="text-sm text-[#8A8692] uppercase tracking-wider">Revenue Share</span>
            </div>
            <div className="font-display text-7xl text-[#D4A853] font-bold my-4">40%</div>
            <p className="text-[#8A8692] text-sm mb-6">Lifetime recurring commission on every payment</p>
            <ul className="space-y-3">
              {revshareFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <Check className="w-4 h-4 text-[#D4A853] mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* CPA */}
          <div className="bg-[#14141F] border-t-4 border-[#C2506A] rounded-xl p-10">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-[#C2506A]" />
              <span className="text-sm text-[#8A8692] uppercase tracking-wider">Cost Per Action</span>
            </div>
            <div className="font-display text-5xl text-[#C2506A] font-bold my-4">Up to $50</div>
            <p className="text-[#8A8692] text-sm mb-6">Per qualified signup — paid weekly</p>
            <ul className="space-y-3">
              {cpaFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <Check className="w-4 h-4 text-[#C2506A] mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION F — TRACKING & SUPPORT */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-8 h-8 text-[#D4A853]" />
              <h3 className="font-display text-2xl font-bold">Advanced Tracking & Analytics</h3>
            </div>
            <ul className="space-y-4">
              {trackingPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[#8A8692]">
                  <Check className="w-4 h-4 text-[#D4A853] mt-1 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Headphones className="w-8 h-8 text-[#D4A853]" />
              <h3 className="font-display text-2xl font-bold">Dedicated Affiliate Support</h3>
            </div>
            <ul className="space-y-4">
              {supportPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[#8A8692]">
                  <Check className="w-4 h-4 text-[#D4A853] mt-1 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION G — FAQ */}
      <section className="py-20 px-6">
        <h2 className="font-display text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-[#14141F] rounded-lg mb-2 overflow-hidden border border-white/[0.06]">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-5 flex items-center justify-between text-left"
              >
                <span className="font-medium">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#8A8692] shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-[#8A8692] text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION H — APPLICATION FORM */}
      <section id="apply" className="py-20 px-6">
        <h2 className="font-display text-3xl font-bold text-center mb-2">Apply Now</h2>
        <p className="text-[#8A8692] text-center mb-12">Get approved within 24 hours</p>

        {submitted ? (
          <div className="max-w-xl mx-auto bg-[#14141F] rounded-xl p-12 border border-white/[0.06] text-center">
            <div className="w-16 h-16 rounded-full bg-[#D4A853]/10 flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-[#D4A853]" />
            </div>
            <h3 className="font-display text-2xl font-bold mb-3">Application Submitted!</h3>
            <p className="text-[#8A8692] mb-8">We&apos;ll review your application and get back to you within 24 hours. Check your email for confirmation.</p>
            <Link href="/" className="text-[#D4A853] hover:underline inline-flex items-center gap-1.5">
              Back to Luxxa <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-[#14141F] rounded-xl p-8 border border-white/[0.06]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-[#8A8692] mb-1.5">First Name *</label>
                <input
                  type="text" required value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full bg-[#0A0A0F] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#8A8692]/50 focus:outline-none focus:border-[#D4A853]/50 transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm text-[#8A8692] mb-1.5">Last Name</label>
                <input
                  type="text" value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full bg-[#0A0A0F] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#8A8692]/50 focus:outline-none focus:border-[#D4A853]/50 transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm text-[#8A8692] mb-1.5">Email *</label>
              <input
                type="email" required value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#0A0A0F] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#8A8692]/50 focus:outline-none focus:border-[#D4A853]/50 transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm text-[#8A8692] mb-1.5">Phone</label>
              <input
                type="tel" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-[#0A0A0F] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#8A8692]/50 focus:outline-none focus:border-[#D4A853]/50 transition-colors"
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm text-[#8A8692] mb-1.5">Website / Social Profile</label>
              <input
                type="url" value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="w-full bg-[#0A0A0F] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#8A8692]/50 focus:outline-none focus:border-[#D4A853]/50 transition-colors"
                placeholder="https://yoursite.com"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm text-[#8A8692] mb-1.5">How will you promote Luxxa?</label>
              <select
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                className="w-full bg-[#0A0A0F] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-[#F0EDE6] focus:outline-none focus:border-[#D4A853]/50 transition-colors"
              >
                <option value="">Select a channel</option>
                <option value="social">Social Media</option>
                <option value="blog">Blog / Review Site</option>
                <option value="youtube">YouTube / Video</option>
                <option value="email">Email Marketing</option>
                <option value="paid">Paid Advertising</option>
                <option value="community">Community / Forum</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-sm text-[#8A8692] mb-1.5">Tell us about your audience</label>
              <textarea
                value={form.message} rows={3}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#0A0A0F] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#8A8692]/50 focus:outline-none focus:border-[#D4A853]/50 transition-colors resize-none"
                placeholder="Describe your audience, traffic volume, and promotion strategy..."
              />
            </div>
            <label className="flex items-start gap-3 mb-6 cursor-pointer">
              <input
                type="checkbox" checked={form.agree}
                onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                className="mt-1 accent-[#D4A853]"
              />
              <span className="text-sm text-[#8A8692]">
                I agree to the Luxxa Affiliate Terms of Service and confirm that I will not use fraudulent or incentivized traffic.
              </span>
            </label>
            <button
              type="submit"
              className="w-full bg-[#D4A853] hover:bg-[#D4A853]/90 text-[#0A0A0F] font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              Submit Application <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </section>

      {/* SECTION I — FOOTER */}
      <footer className="bg-[#14141F] py-10 px-6 text-center border-t border-white/[0.06]">
        <span className="font-display text-xl font-bold text-[#D4A853] tracking-wide">LUXXA</span>
        <p className="text-[#8A8692] text-sm mt-3">&copy; 2026 Luxxa. All rights reserved.</p>
        <div className="flex items-center justify-center gap-4 mt-4 text-sm text-[#8A8692]">
          <Link href="/terms" className="hover:text-[#F0EDE6] transition-colors">Terms</Link>
          <span className="text-white/10">|</span>
          <Link href="/privacy" className="hover:text-[#F0EDE6] transition-colors">Privacy</Link>
          <span className="text-white/10">|</span>
          <Link href="/contact" className="hover:text-[#F0EDE6] transition-colors">Contact</Link>
        </div>
      </footer>
    </div>
  );
}