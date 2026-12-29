
import type { Metadata } from "next";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "COSMEX General Trading",
  description:
    "COSMEX General Trading - Premium health, beauty, hair care and personal care products.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
