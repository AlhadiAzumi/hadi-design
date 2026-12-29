import type { Metadata } from "next";
import { Geist, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/components/site-provider";
import { Navbar } from "@/components/navbar";
import { CommandPalette } from "@/components/command-palette";
import { BriefModal } from "@/components/brief-modal";

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alhadi Azumi — Jasa Desain & Edit Visual",
  description:
    "Portofolio Alhadi Azumi (@alhdzm), dengan karya desain poster, feed media sosial, logo, UI/UX, dan website.",
  metadataBase: new URL("https://alhadiazumi.dev"),
  openGraph: {
    title: "Alhadi Azumi — Jasa Desain & Edit Visual",
    description:
      "Karya desain poster, feed media sosial, logo, UI/UX, dan website oleh Alhadi Azumi.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alhadi Azumi — Jasa Desain & Edit Visual",
    description: "Desain dan edit poster, feed media sosial, logo, UI/UX, dan website.",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${body.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var l=localStorage.getItem('locale');if(t==='dark')document.documentElement.classList.add('dark');if(l==='en'||l==='id')document.documentElement.lang=l;}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full text-[var(--fg)] antialiased">
        <SiteProvider>
          <Navbar />
          <CommandPalette />
          <BriefModal />
          <div className="relative flex min-h-screen flex-col">{children}</div>
        </SiteProvider>
      </body>
    </html>
  );
}
