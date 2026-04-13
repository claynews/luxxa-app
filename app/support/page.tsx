"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, HelpCircle, Lightbulb, ChevronRight, X, Send, ExternalLink, Check } from "lucide-react";

export default function SupportPage() {
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState("");
  const [feedback, setFeedback] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!category || !feedback.trim() || !email.trim()) return;
    // eslint-disable-next-line no-console
    console.log("[Support] Feedback:", { category, feedback, email });
    setSubmitted(true);
  }

  const resources = [
    { icon: MessageCircle, title: "Join the Discord", desc: "Get instant help from the Luxxa community", href: "#", external: true, tooltip: "Discord coming soon" },
    { icon: HelpCircle, title: "FAQ & Help Center", desc: "Guides, troubleshooting, and common questions", href: "/support/faq" },
    { icon: Lightbulb, title: "Feedback Board", desc: "Report bugs, request features, and vote on ideas", href: "/support/feedback" },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />Back
      </Link>

      <h1 className="text-3xl font-bold font-display mb-2">Support & Feedback</h1>
      <p className="text-sm text-text-muted mb-8">Most questions can be answered through these resources.</p>

      <div className="space-y-2 mb-8">
        {resources.map((r) => (
          <Link key={r.title} href={r.href} title={r.tooltip}
            className="flex items-center gap-4 p-4 rounded-card bg-surface border border-white/[0.06] hover:border-white/[0.12] transition-colors">
            <r.icon className="w-5 h-5 text-gold flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-text-primary">{r.title}</p>
              <p className="text-xs text-text-muted mt-0.5">{r.desc}</p>
            </div>
            {r.external ? <ExternalLink className="w-4 h-4 text-text-muted/30" /> : <ChevronRight className="w-4 h-4 text-text-muted/30" />}
          </Link>
        ))}
      </div>

      <p className="text-center">
        <button onClick={() => { setShowModal(true); setSubmitted(false); }} className="text-sm text-rose hover:text-rose-hover transition-colors">
          Still need help? Contact Support
        </button>
      </p>

      {/* Contact Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-surface border border-white/[0.06] rounded-xl p-8 max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display text-text-primary">Share Your Feedback</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 text-text-muted hover:text-text-primary"><X className="w-5 h-5" /></button>
            </div>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-7 h-7 text-gold" />
                </div>
                <h3 className="text-lg font-display text-text-primary mb-2">Feedback submitted!</h3>
                <p className="text-sm text-text-muted mb-6">We&apos;ll get back to you within 24 hours.</p>
                <button onClick={() => setShowModal(false)} className="px-6 py-2.5 rounded-button bg-rose hover:bg-rose-hover text-white text-sm font-medium transition-colors">Close</button>
              </div>
            ) : (
              <>
                <div className="p-3 rounded-card bg-background border-l-2 border-l-gold mb-6">
                  <p className="text-xs text-text-muted">Most customers find answers in our <Link href="/support/faq" className="text-rose hover:underline">FAQ</Link> and <Link href="/support/faq" className="text-rose hover:underline">troubleshooting guide</Link>.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} required
                      className="w-full px-4 py-2.5 bg-background border border-white/[0.06] rounded-lg text-sm text-text-primary focus:outline-none focus:border-gold/40">
                      <option value="" disabled>Select a category</option>
                      <option>Payments/Billing</option><option>Moderation</option><option>Generation Quality</option>
                      <option>Technical Issue</option><option>Account</option><option>Feature Request</option><option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Feedback</label>
                    <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} required rows={4} placeholder="Tell us what's on your mind..."
                      className="w-full px-4 py-2.5 bg-background border border-white/[0.06] rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-gold/40 resize-none" />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Email address (required)</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="your@email.com"
                      className="w-full px-4 py-2.5 bg-background border border-white/[0.06] rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-gold/40" />
                    <p className="text-[11px] text-text-muted/50 mt-1">We&apos;ll email you back within 24 hours with official support.</p>
                  </div>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 py-3 rounded-button bg-rose hover:bg-rose-hover text-white font-medium text-sm transition-colors">
                    <Send className="w-4 h-4" />Submit Feedback
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
