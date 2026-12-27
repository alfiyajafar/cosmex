
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { UserRound, LogOut, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function UserMenu() {
  const [user, setUser] = useState<{
    email?: string;
    phone?: string;
  } | null>(null);

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      const { data } = await supabase.auth.getUser();

      if (mounted) {
        setUser(data.user);
      }
    }

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function handleSignOut() {
    setLoading(true);

    const { error } = await supabase.auth.signOut();

    setLoading(false);

    if (!error) {
      setUser(null);
      setOpen(false);
    }
  }

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        aria-label="Account"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171512] text-[#171512] transition hover:border-[#b58a3c] hover:bg-[#e8dfd1] sm:h-10 sm:w-10"
      >
        <UserRound size={20} strokeWidth={1.7} />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close account menu"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />

          <div className="absolute right-0 top-full z-50 mt-4 w-[min(340px,calc(100vw-24px))] rounded-2xl border border-[#e8dfd1] bg-white p-5 shadow-xl sm:p-6">
            {user ? (
              <>
                <p className="text-lg font-light text-[#b58a3c]">
                  Your COSMEX Account
                </p>

                <p className="mt-3 break-all text-sm text-[#171512]">
                  {user.email || user.phone}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  You are signed in.
                </p>

                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="mt-5 block rounded-lg border border-[#e8dfd1] px-4 py-3 text-center text-sm text-[#171512] transition hover:border-[#b58a3c] hover:bg-[#f8f5ef]"
                >
                  Continue shopping
                </Link>

                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={loading}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#171512] px-4 py-3 text-sm text-white transition hover:bg-[#403a31] disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <LogOut size={16} />
                  )}
                  {loading ? "Signing out..." : "Sign out"}
                </button>
              </>
            ) : (
              <>
                <p className="text-lg font-light text-[#b58a3c]">
                  Your COSMEX Account
                </p>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Sign in to your COSMEX account using your email address.
                </p>

                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="mt-5 flex w-full items-center justify-center rounded-lg bg-[#171512] px-4 py-3 text-sm !text-white transition hover:bg-[#403a31]"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
