import Link from "next/link";
import { ChevronRight, Mail } from "lucide-react";

const SECTIONS = [
  {
    title: "Core Policies",
    items: [
      { title: "Terms of Service", desc: "Your agreement with Luxxa", slug: "terms" },
      { title: "Privacy Policy", desc: "How we handle your personal information", slug: "privacy" },
      { title: "Refund Policy", desc: "Subscription and payment refund terms", slug: "refunds" },
    ],
  },
  {
    title: "Content Policies",
    items: [
      { title: "Prohibited Content Policy", desc: "Content that is not allowed on our platform", slug: "prohibited-content" },
      { title: "Content Removal Policy", desc: "How and when content may be removed", slug: "content-removal" },
      { title: "Content Moderation Policy", desc: "Our approach to moderating platform content", slug: "content-moderation" },
      { title: "Pre/Post Screening Policy", desc: "How content is reviewed before and after publication", slug: "screening" },
    ],
  },
  {
    title: "Legal & Compliance",
    items: [
      { title: "Complaint Policy", desc: "How to file complaints and our response process", slug: "complaints" },
      { title: "18 U.S.C 2257 Exemption", desc: "Federal record-keeping exemption notice", slug: "2257" },
      { title: "Underage Policy", desc: "Strict policies regarding minors", slug: "underage" },
      { title: "AML/Anti-Fraud Policy", desc: "Anti-money laundering and fraud prevention", slug: "aml" },
      { title: "Sex Trafficking Policy", desc: "Zero-tolerance trafficking prevention policy", slug: "trafficking" },
    ],
  },
];

export default function LegalHubPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-display mb-2">Terms & Policies</h1>
      <p className="text-sm text-text-muted mb-8">Review our terms, privacy policies, and legal documents.</p>

      {SECTIONS.map((section) => (
        <div key={section.title} className="mb-8">
          <h2 className="text-xs text-text-muted uppercase tracking-wider mb-3 px-1">{section.title}</h2>
          <div className="rounded-card bg-surface border border-white/[0.06] overflow-hidden divide-y divide-white/[0.04]">
            {section.items.map((item) => (
              <Link key={item.slug} href={`/legal/${item.slug}`}
                className="flex items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors">
                <div>
                  <p className="text-sm font-medium text-text-primary">{item.title}</p>
                  <p className="text-xs text-text-muted mt-0.5">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-text-muted/30 flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      ))}

      <div className="text-center mt-12 pb-8">
        <p className="text-sm text-text-muted flex items-center justify-center gap-2">
          <Mail className="w-4 h-4" />Questions? Contact support@luxxa.ai
        </p>
      </div>
    </div>
  );
}
