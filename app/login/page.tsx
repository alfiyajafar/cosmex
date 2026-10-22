"use client";

import { useState } from "react";

type Method = "phone" | "email" | null;

export default function LoginPage() {
  const [method, setMethod] = useState<Method>(null);
  const [value, setValue] = useState("");
  const [verificationSent, setVerificationSent] = useState(false);
  const [code, setCode] = useState("");

  const handleSendCode = () => {
    if (!value.trim()) return;

    setVerificationSent(true);
  };

  const handleBack = () => {
    setVerificationSent(false);
    setCode("");
  };

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-16">
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center justify-center">

        <div className="w-full">

          {/* Brand */}
          <div className="mb-10 text-center">
            <p className="text-3xl font-medium tracking-[0.18em] text-[#171512]">
              COSMEX
            </p>

            <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#b48b4e]">
              General Trading
            </p>
          </div>

          {!verificationSent ? (
            <>
              {/* Heading */}
              <div className="text-center">
                <h1 className="text-4xl font-light tracking-tight text-[#171512]">
                  Welcome to COSMEX
                </h1>

                <p className="mt-4 text-base leading-7 text-[#66615a]">
                  Sign in or create your account using your preferred
                  verification method.
                </p>
              </div>

              {/* Verification Methods */}
              <div className="mt-10 space-y-4">

                {/* Phone */}
                <button
                  type="button"
                  onClick={() => {
                    setMethod("phone");
                    setValue("");
                  }}
                  className={`w-full rounded-2xl border bg-white p-5 text-left transition ${
                    method === "phone"
                      ? "border-[#b48b4e] shadow-sm"
                      : "border-black/10 hover:border-[#b48b4e]/60"
                  }`}
                >
                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1eadf] text-[#8f763f]">
                      <span className="text-lg">📱</span>
                    </div>

                    <div>
                      <p className="text-base font-medium text-[#171512]">
                        Continue with Phone
                      </p>

                      <p className="mt-1 text-sm text-[#777]">
                        Receive a verification code by SMS
                      </p>
                    </div>

                  </div>
                </button>

                {/* Email */}
                <button
                  type="button"
                  onClick={() => {
                    setMethod("email");
                    setValue("");
                  }}
                  className={`w-full rounded-2xl border bg-white p-5 text-left transition ${
                    method === "email"
                      ? "border-[#b48b4e] shadow-sm"
                      : "border-black/10 hover:border-[#b48b4e]/60"
                  }`}
                >
                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1eadf] text-[#8f763f]">
                      <span className="text-lg">✉</span>
                    </div>

                    <div>
                      <p className="text-base font-medium text-[#171512]">
                        Continue with Email
                      </p>

                      <p className="mt-1 text-sm text-[#777]">
                        Receive a verification code by email
                      </p>
                    </div>

                  </div>
                </button>

              </div>

              {/* Input */}
              {method && (
                <div className="mt-8">

                  <label className="mb-2 block text-sm text-[#555]">
                    {method === "phone"
                      ? "Mobile Number"
                      : "Email Address"}
                  </label>

                  <input
                    type={method === "email" ? "email" : "tel"}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={
                      method === "phone"
                        ? "Enter your mobile number"
                        : "Enter your email address"
                    }
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-[#171512] outline-none transition placeholder:text-[#aaa] focus:border-[#b48b4e]"
                  />

                  <button
                    type="button"
                    onClick={handleSendCode}
                    className="mt-5 w-full rounded-full bg-[#171512] px-6 py-4 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2723]"
                  >
                    Send Verification Code
                  </button>

                </div>
              )}

              {/* Small Note */}
              <p className="mt-8 text-center text-xs leading-5 text-[#888]">
                No password required. We'll use a secure verification
                code to sign you in.
              </p>
            </>
          ) : (
            <>
              {/* Verification Screen */}
              <div className="text-center">

                <h1 className="text-4xl font-light tracking-tight text-[#171512]">
                  Verify Your Account
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-base leading-7 text-[#66615a]">
                  We sent a verification code to your{" "}
                  {method === "phone" ? "mobile number" : "email address"}.
                </p>

              </div>

              {/* Code Input */}
              <div className="mt-10">

                <label className="mb-2 block text-sm text-[#555]">
                  Verification Code
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) =>
                    setCode(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter 6-digit code"
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-4 text-center text-xl tracking-[0.5em] text-[#171512] outline-none transition placeholder:text-sm placeholder:tracking-normal focus:border-[#b48b4e]"
                />

                <button
                  type="button"
                  className="mt-5 w-full rounded-full bg-[#171512] px-6 py-4 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2723]"
                >
                  Verify & Continue
                </button>

              </div>

              {/* Resend */}
              <div className="mt-6 text-center">
                <button
                  type="button"
                  className="text-sm text-[#8f763f] transition hover:text-[#171512]"
                >
                  Resend Code
                </button>
              </div>

              {/* Back */}
              <button
                type="button"
                onClick={handleBack}
                className="mx-auto mt-5 block text-sm text-[#777] transition hover:text-[#171512]"
              >
                ← Change {method === "phone" ? "phone number" : "email"}
              </button>
            </>
          )}

        </div>
      </div>
    </main>
  );
}