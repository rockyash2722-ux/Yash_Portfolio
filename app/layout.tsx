import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080c14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${portfolio.name} | ${portfolio.role}`,
  description: `${portfolio.name} is a 3rd-year B.Tech CSE (AI & ML) student at GLA University, actively developing foundations in programming, web development, and databases.`,
  keywords: [
    "Yash Chaudhary",
    "GLA University",
    "B.Tech CSE",
    "AI-ML Student",
    "Python",
    "Portfolio",
    "Computer Science Student"
  ],
  authors: [{ name: portfolio.name, url: `mailto:${portfolio.email}` }],
  creator: portfolio.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio.local",
    title: `${portfolio.name} | ${portfolio.role}`,
    description: `${portfolio.name} - 3rd-year B.Tech Computer Science & Engineering (AI-ML) student at GLA University.`,
    siteName: `${portfolio.name} Portfolio`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}>
      <body className="bg-[#080c14] text-slate-100 min-h-screen antialiased selection:bg-cyan-500/20 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
