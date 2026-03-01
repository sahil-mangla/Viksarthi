import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Viksarthi – Your Conscious Living Companion",
  description: "AI-driven hyper-local ecosystem for smarter finance, time management, and community engagement. Powered by AMD XDNA NPU.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="ambient-glow" />
        {children}
      </body>
    </html>
  );
}
