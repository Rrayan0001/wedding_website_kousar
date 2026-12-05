import type { Metadata, Viewport } from "next";
import {
  Allura,
  Amiri,
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-capital-script",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kousar Fathima & Aleem Khan | Wedding Invitation",
  description:
    "Together with their families, Kousar Fathima and Aleem Khan invite you to their wedding celebrations — Nikah on Thursday, 24 December 2026 at CMA Royal, Bengaluru, and Valima on Sunday, 27 December 2026 at Syed's Convention Hall, Bangarpet.",
  openGraph: {
    title: "Kousar & Aleem — Wedding Invitation",
    description:
      "In Sha Allah. Nikah · Thursday, 24 December 2026 · CMA Royal, Bengaluru.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2c0610",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cinzel.variable} ${cormorant.variable} ${greatVibes.variable} ${allura.variable} ${amiri.variable}`}
    >
      <body className="locked" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <noscript>
          <style>{`
            body { overflow-x: hidden !important; height: auto !important; touch-action: auto !important; }
            #intro-screen { display: none !important; }
            .invite-line, .bismillah-box, .hero-cta-box, .couple-ampersand { opacity: 1 !important; transform: none !important; }
            .hero-name-wipe, .section-title-wipe, .card-calligraphy-wrap { clip-path: none !important; }
            .event-btn-wrap, .date-char, .closing-word { opacity: 1 !important; transform: none !important; }
            #palace-fills { opacity: 1 !important; }
          `}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
