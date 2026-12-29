import type { Metadata } from "next";
import { Fragment_Mono, Inter, Newsreader } from "next/font/google";
import { Shell } from "@/components/demos/shell";
import { site } from "@/lib/sections";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });
const fragment = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-fragment" });

const title = "a5o: a flat, monochrome design system for React";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s | a5o" },
  description: "Tokens, rules and React components in Tailwind for apps people work in all day. Flat, borderless and monochrome, installed with the shadcn CLI.",
  openGraph: { siteName: "a5o", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${fragment.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint, so a saved theme doesn't flash. */}
        <script dangerouslySetInnerHTML={{ __html: "if(self!==top)document.documentElement.dataset.framed='';const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t" }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
