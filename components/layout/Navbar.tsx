"use client";

import { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, Coins, User } from "lucide-react";
import ProfileDropdown from "./ProfileDropdown";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("q") ?? ""
  );

  // Sync search input with URL param when navigating
  useEffect(() => {
    setSearchQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  function handleSearch(value: string) {
    setSearchQuery(value);

    // Only update URL on the explore page (/)
    if (pathname === "/") {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("q", value);
      } else {
        params.delete("q");
      }
      router.replace(`/?${params.toString()}`, { scroll: false });
    } else if (value) {
      // Navigate to explore page with search query
      router.push(`/?q=${encodeURIComponent(value)}`);
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/80 backdrop-blur-md border-b border-white/[0.06]">
      <div className="flex items-center justify-between h-full px-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="font-display text-2xl font-bold tracking-wide text-gold">
            LUXXA
          </span>
        </Link>

        {/* Search bar — hidden on mobile */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search characters, templates, creators..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface rounded-button text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {session ? (
            <>
              {/* Coin balance */}
              <Link
                href="/wallet"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-button bg-surface border border-white/[0.06] hover:border-gold/30 transition-colors"
              >
                <Coins className="w-4 h-4 text-gold" />
                <span className="text-sm font-medium text-text-primary">
                  0
                </span>
              </Link>

              {/* User avatar */}
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="w-9 h-9 rounded-full bg-surface border border-white/[0.06] hover:border-gold/30 transition-colors flex items-center justify-center overflow-hidden"
                >
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt=""
                      width={36}
                      height={36}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-4 h-4 text-text-muted" />
                  )}
                </button>

                {showDropdown && (
                  <ProfileDropdown
                    onClose={() => setShowDropdown(false)}
                  />
                )}
              </div>
            </>
          ) : (
            <button
              onClick={() => signIn()}
              className="px-4 py-2 text-sm font-medium rounded-button bg-rose hover:bg-rose-hover text-white transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
