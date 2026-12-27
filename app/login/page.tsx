
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [value, setValue] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      const { data } = await supabase.auth.getUser();

      if (mounted) {
        setUserEmail(data.user?.email ?? null);
      }
    }

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUserEmail(session?.user.email ?? null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function sendCode() {
    const input = value.trim();

    if (!input) {
      setMessage("Please enter your email address.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: input,
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) throw error;

      setSent(true);
      setMessage("A 6-digit verification code has been sent to your email.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to send verification code."
      );
    } finally {
      setLoading(false);
    }
  }

  async function verifyCode() {
    if (!/^\d{6}$/.test(code.trim())) {
      setMessage("Please enter the 6-digit verification code.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.verifyOtp({
        email: value.trim(),
        token: code.trim(),
        type: "email",
      });

      if (error) throw error;

      window.location.href = "/";
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Verification failed. Please check the code."
      );
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    setLoading(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
    } else {
      setUserEmail(null);
      setValue("");
      setCode("");
      setSent(false);
      setMessage("You have signed out.");
    }

    setLoading(false);
  }

  if (userEmail) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f6f2] px-5 py-10">
        <section className="w-full max-w-md rounded-3xl border border-[#e8dfd1] bg-white p-8 text-center shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b58a3c]">
            COSMEX
          </p>

          <h1 className="mt-5 text-3xl font-light text-[#171512]">
            You&apos;re signed in
          </h1>

          <p className="mt-4 break-all text-sm text-gray-500">
            {userEmail}
          </p>

          <a
            href="/"
            className="mt-8 block w-full rounded-full border border-[#d8cbb8] bg-white px-5 py-4 text-center text-sm font-medium text-[#171512] transition-colors duration-200 hover:border-[#b58a3c] hover:bg-[#f8f6f2]"
          >
            Continue to website
          </a>

          <button
            type="button"
            onClick={signOut}
            disabled={loading}
            className="mt-4 text-sm text-gray-500 underline disabled:opacity-50"
          >
            {loading ? "Signing out..." : "Sign out"}
          </button>

          {message && (
            <p role="status" className="mt-4 text-sm text-gray-600">
              {message}
            </p>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f6f2] px-5 py-10">
      <section className="w-full max-w-md rounded-3xl border border-[#e8dfd1] bg-white p-8 shadow-sm sm:p-10">
        <a
          href="/"
          className="text-xs uppercase tracking-[0.35em] text-[#b58a3c]"
        >
          COSMEX
        </a>

        <h1 className="mt-7 text-3xl font-light text-[#171512]">
          Sign in
        </h1>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Sign in to your COSMEX account using your email address.
        </p>

        <form
          className="mt-7 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();

            if (sent) {
              void verifyCode();
            } else {
              void sendCode();
            }
          }}
        >
          <label className="block text-sm text-[#171512]">
            Email address

            <input
              type="email"
              required
              autoComplete="email"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="you@example.com"
              disabled={sent}
              className="mt-2 w-full rounded-xl border border-[#e8dfd1] bg-white px-4 py-3 text-[#171512] outline-none transition focus:border-[#b58a3c] disabled:bg-gray-50"
            />
          </label>

          {sent && (
            <label className="block text-sm text-[#171512]">
              6-digit verification code

              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                pattern="[0-9]{6}"
                required
                value={code}
                onChange={(event) =>
                  setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="Enter OTP"
                className="mt-2 w-full rounded-xl border border-[#e8dfd1] bg-white px-4 py-3 tracking-[0.3em] text-[#171512] outline-none focus:border-[#b58a3c]"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#403d35] px-5 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#171512] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : sent
                ? "Verify OTP"
                : "Send OTP"}
          </button>
        </form>

        {sent && (
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setCode("");
              setMessage("");
            }}
            className="mt-4 text-sm text-gray-500 underline"
          >
            Use a different email
          </button>
        )}

        {message && (
          <p
            role="status"
            className="mt-5 break-words text-sm leading-6 text-gray-600"
          >
            {message}
          </p>
        )}

        <p className="mt-7 text-center text-xs leading-5 text-gray-400">
          By continuing, you agree to use COSMEX responsibly.
        </p>
      </section>
    </main>
  );
}
