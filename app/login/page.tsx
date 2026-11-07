
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Method = "email" | "phone";

export default function LoginPage() {
  const [method, setMethod] = useState<Method>("email");
  const [value, setValue] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userPhone, setUserPhone] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    let mounted = true;

    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (mounted) {
        setUserEmail(data.user?.email ?? null);
        setUserPhone(data.user?.phone ?? null);
      }
    };

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUserEmail(session?.user.email ?? null);
        setUserPhone(session?.user.phone ?? null);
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
      setMessage(
        method === "email"
          ? "Please enter your email address."
          : "Please enter your phone number with country code."
      );
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      if (method === "email") {
        const { error } = await supabase.auth.signInWithOtp({
          email: input,
          options: {
            shouldCreateUser: true,
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        if (error) throw error;

        setSent(true);
        setMessage("Check your email and click the sign-in link to continue.");
      } else {
        const { error } = await supabase.auth.signInWithOtp({
          phone: input,
          options: { shouldCreateUser: true },
        });

        if (error) throw error;

        setSent(true);
        setMessage("OTP sent. Enter the 6-digit code from your SMS.");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to send verification."
      );
    } finally {
      setLoading(false);
    }
  }

  async function verifyPhone() {
    if (!/^\d{6}$/.test(code.trim())) {
      setMessage("Enter the 6-digit OTP.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.verifyOtp({
        phone: value.trim(),
        token: code.trim(),
        type: "sms",
      });

      if (error) throw error;

      setMessage("Phone verified successfully.");
      window.location.href = "/";
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "OTP verification failed."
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
      setUserPhone(null);
      setValue("");
      setCode("");
      setSent(false);
      setMessage("You have signed out.");
    }

    setLoading(false);
  }

  if (userEmail || userPhone) {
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
            {userEmail ?? userPhone}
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
          Welcome back
        </h1>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          Sign in to your COSMEX account.
        </p>

        <div className="mt-7 grid grid-cols-2 rounded-full bg-[#f5f2ec] p-1">
          <button
            type="button"
            onClick={() => {
              setMethod("email");
              setSent(false);
              setCode("");
              setMessage("");
            }}
            className={`rounded-full px-4 py-3 text-sm transition ${
              method === "email"
                ? "bg-white text-[#171512] shadow-sm"
                : "text-gray-500"
            }`}
          >
            Email
          </button>

          <button
            type="button"
            onClick={() => {
              setMethod("phone");
              setSent(false);
              setCode("");
              setMessage("");
            }}
            className={`rounded-full px-4 py-3 text-sm transition ${
              method === "phone"
                ? "bg-white text-[#171512] shadow-sm"
                : "text-gray-500"
            }`}
          >
            Phone
          </button>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (method === "phone" && sent) {
              void verifyPhone();
            } else {
              void sendCode();
            }
          }}
        >
          <label className="block text-sm text-[#171512]">
            {method === "email" ? "Email address" : "Phone number"}
            <input
              type={method === "email" ? "email" : "tel"}
              required
              autoComplete={method === "email" ? "email" : "tel"}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder={
                method === "email"
                  ? "you@example.com"
                  : "Include country code, e.g. +91..."
              }
              disabled={sent}
              className="mt-2 w-full rounded-xl border border-[#e8dfd1] px-4 py-3 outline-none transition focus:border-[#b58a3c] disabled:bg-gray-50"
            />
          </label>

          {method === "phone" && sent && (
            <label className="block text-sm text-[#171512]">
              6-digit OTP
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
                className="mt-2 w-full rounded-xl border border-[#e8dfd1] px-4 py-3 tracking-[0.3em] outline-none focus:border-[#b58a3c]"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#171512] px-5 py-3.5 text-sm text-white transition hover:bg-[#403a31] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : method === "email"
                ? "Send sign-in link"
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
            Use a different {method === "email" ? "email" : "phone number"}
          </button>
        )}

        {message && (
          <p role="status" className="mt-5 break-words text-sm leading-6 text-gray-600">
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
