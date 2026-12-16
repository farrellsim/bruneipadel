import type { Metadata, Viewport } from "next";
import { Archivo, Fira_Code, Inter } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Providers } from "@/components/site/providers";
import { indexingAllowed } from "@/lib/indexing";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-fira-code", display: "swap" });
// Wide display face standing in for Benzin (the old site's heading font) until a web licence is confirmed.
const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bruneipadelleague.com"),
  title: {
    default: "Brunei Padel League",
    template: "%s · Brunei Padel League",
  },
  description:
    "Brunei's national padel tournament & ranking platform. Compete in official tournaments, earn RallyPoints, and climb the national rankings.",
  appleWebApp: { title: "Brunei Padel League", statusBarStyle: "black" },
  openGraph: { siteName: "Brunei Padel League", type: "website" },
  // Kept out of search results until the site moves to bruneipadelleague.com (see lib/indexing.ts).
  robots: indexingAllowed() ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0E1A33",
};

/**
 * Runs before first paint: skips the home intro for a returning visit in this
 * tab session, for reduced motion, and on every page but the home page.
 */
const introGate = `try{var d=document.documentElement;if(location.pathname!=="/"||sessionStorage.getItem("bpl-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="skip"}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${firaCode.variable} ${display.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body className="min-h-dvh">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
