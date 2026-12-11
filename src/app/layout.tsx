import type { Metadata } from "next";
import {
  Playfair_Display,
  DM_Sans,
  JetBrains_Mono,
  Noto_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import { CAMPAIGN_CONFIG } from "@/data/campaign";
import { LanguageProvider } from "@/components/LanguageProvider";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: CAMPAIGN_CONFIG.siteTitle,
  description: CAMPAIGN_CONFIG.siteDescription,
  openGraph: {
    title: CAMPAIGN_CONFIG.siteTitle,
    description: CAMPAIGN_CONFIG.siteDescription,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${notoSansArabic.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F6F1E8] text-[#171717] font-sans antialiased selection:bg-[#D6AD60] selection:text-[#101D35]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
