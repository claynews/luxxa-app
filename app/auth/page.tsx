"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, Phone, Film, ImageIcon, Mail, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthContext";

export default function AuthPage() {
  const { user, signInWithGoogle, signInWithEmail, signUpWithEmail } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (user) router.push("/"); }, [user, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fn = mode === "signup" ? signUpWithEmail : signInWithEmail;
    const result = await fn(email, password);
    setLoading(false);
    if (result.error) setError(result.error);
    else if (mode === "signup") setError("Check your email for a confirmation link!");
  }

  const features = [
    { icon: MessageCircle, label: "Roleplay Chat" },
    { icon: Phone, label: "Voice Calls" },
    { icon: Film, label: "Video Gen" },
    { icon: ImageIcon, label: "Custom Images" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A0A0F] via-[#1a0a1a] to-[#0A0A0F] px-4">
      <div className="w-full max-w-[440px] bg-surface/80 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-text-primary tracking-tight">
            {mode === "signup" ? "SIGN UP FOR FREE" : "WELCOME BACK"}
          </h1>
          <p className="text-sm text-text-muted mt-2">
            {mode === "signup" ? "1,000,000+ AI companions are waiting for you" : "Sign in to continue your journey"}
          </p>
        </div>

        {/* Google button */}
        <button onClick={signInWithGoogle}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-full bg-white text-gray-800 font-medium text-sm shadow-md hover:shadow-lg transition-all hover:scale-[1.02]">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/[0.08]" />
          <span className="text-xs text-text-muted">OR</span>
          <div className="flex-1 h-px bg-white/[0.08]" />
        </div>

        {!showEmail ? (
          <button onClick={() => setShowEmail(true)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-white/[0.12] text-text-primary text-sm font-medium hover:bg-white/[0.04] transition-colors">
            <Mail className="w-4 h-4" />Continue with email
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" required
              className="w-full px-4 py-3 bg-background border border-white/[0.08] rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-rose/40" />
            <div className="relative">
              <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required minLength={6}
                className="w-full px-4 py-3 bg-background border border-white/[0.08] rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-rose/40 pr-10" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && <p className="text-xs text-rose text-center">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-full bg-rose hover:bg-rose-hover text-white font-medium text-sm transition-colors disabled:opacity-50">
              {loading ? "..." : mode === "signup" ? "Sign Up" : "Log In"}
            </button>
            <p className="text-xs text-text-muted text-center">
              {mode === "signup" ? (
                <>Already have an account? <button type="button" onClick={() => setMode("login")} className="text-rose">Log in</button></>
              ) : (
                <>Don&apos;t have an account? <button type="button" onClick={() => setMode("signup")} className="text-rose">Sign up</button></>
              )}
            </p>
          </form>
        )}

        {/* Feature icons */}
        <div className="flex justify-center gap-6 mt-8">
          {features.map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full bg-background border border-white/[0.06] flex items-center justify-center">
                <f.icon className="w-4 h-4 text-gold" />
              </div>
              <span className="text-[9px] text-text-muted">{f.label}</span>
            </div>
          ))}
        </div>

        <p className="text-[10px] text-text-muted/50 text-center mt-6 leading-relaxed">
          By continuing, you confirm you are over 18 and agree to the{" "}
          <a href="/legal" className="text-rose hover:underline">Terms and Conditions</a>
        </p>
      </div>
    </div>
  );
}
