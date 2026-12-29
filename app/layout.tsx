import type { Metadata } from "next";
import { Fragment_Mono, Inter, Newsreader } from "next/font/google";
import { Shell } from "@/components/demos/shell";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });
const fragment = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-fragment" });

export const metadata: Metadata = { title: "Design system", description: "Tokens, rules and components." };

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
