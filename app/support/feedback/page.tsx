"use client";

import Link from "next/link";
import { ArrowLeft, Bug, Lightbulb, MessageSquare, ChevronUp } from "lucide-react";

const CATEGORIES = [
  {
    icon: Bug,
    title: "Report a Bug",
    desc: "Something broken or not working as expected? Let us know so we can fix it.",
    color: "text-red-400",
    bg: "bg-red-400/10 border-red-400/20",
  },
  {
    icon: Lightbulb,
    title: "Request a Feature",
    desc: "Have an idea that would make Luxxa better? We'd love to hear it.",
    color: "text-gold",
    bg: "bg-gold/10 border-gold/20",
  },
  {
    icon: MessageSquare,
    title: "General Feedback",
    desc: "Share your thoughts, suggestions, or anything else on your mind.",
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
];

const POPULAR_REQUESTS = [
  { title: "Multi-character scenes", votes: 47, status: "Planned" },
  { title: "Inpainting / face-fix tool", votes: 34, status: "Under Review" },
  { title: "Mobile app (iOS & Android)", votes: 29, status: "Planned" },
];

export default function FeedbackPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/support" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />Support
      </Link>

      <h1 className="text-3xl font-bold font-display mb-2">Feedback Board</h1>
      <p className="text-sm text-text-muted mb-8">Help shape the future of Luxxa. Report bugs, request features, and vote on ideas.</p>

      {/* Category Cards */}
      <div className="space-y-3 mb-10">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.title}
            href="/support"
            className="flex items-center gap-4 p-5 rounded-card bg-surface border border-white/[0.06] hover:border-white/[0.12] transition-colors"
          >
            <div className={`w-10 h-10 rounded-lg ${cat.bg} border flex items-center justify-center flex-shrink-0`}>
              <cat.icon className={`w-5 h-5 ${cat.color}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-text-primary">{cat.title}</p>
              <p className="text-xs text-text-muted mt-0.5">{cat.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Popular Requests */}
      <h2 className="text-xs text-text-muted uppercase tracking-wider mb-3 px-1">Popular Requests</h2>
      <div className="rounded-card bg-surface border border-white/[0.06] overflow-hidden divide-y divide-white/[0.04]">
        {POPULAR_REQUESTS.map((req) => (
          <div key={req.title} className="flex items-center gap-4 px-5 py-4">
            <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
              <ChevronUp className="w-4 h-4 text-gold" />
              <span className="text-xs font-bold text-text-primary">{req.votes}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary">{req.title}</p>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider px-2 py-1 rounded-full bg-gold/10 text-gold border border-gold/20 flex-shrink-0">
              {req.status}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-10 pb-4">
        <p className="text-sm text-text-muted mb-2">Want to submit feedback?</p>
        <Link href="/support" className="text-sm text-rose hover:text-rose-hover transition-colors">
          Contact Support →
        </Link>
      </div>
    </div>
  );
}
