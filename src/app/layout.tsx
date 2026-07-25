import type { Metadata } from "next";
import "./globals.css";
// NOTE: ships with a system-font stack (see globals.css) so it builds
// offline. To use Inter / Space Grotesk from Google Fonts on Vercel, import
// { Inter, Space_Grotesk } from "next/font/google" and pass their
// `.variable` classes to <body> — see README.md for the snippet.
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { CursorGlow } from "@/components/shared/cursor-glow";
import { getProfile } from "@/lib/data";

const profile = getProfile();
const siteUrl = "https://satwikgj.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.tagline,
  keywords: ["Satwik G J", "Software Engineer", "Portfolio", "Full Stack Developer", "Next.js Developer"],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name} — ${profile.title}`,
    description: profile.tagline,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description: profile.tagline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <div className="aurora-bg" />
          <div className="noise" />
          <CursorGlow />
          <Navbar />
          <main className="relative z-10 pt-24">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
