import type { Metadata, Viewport } from "next";
import { Inter, Lexend } from "next/font/google";
import { MobileOnlyGuard } from "@/components/MobileOnlyGuard";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HELMo Entrepreneurship Award",
    template: "%s | HELMo Entrepreneurship Award",
  },
  description:
    "Participez au HELMo Entrepreneurship Award ! Utilisez vos 10 000 Helmoney pour voter et elire les meilleurs projets etudiants et alumni de HELMo.",
  keywords: [
    "HELMo",
    "Entrepreneurship",
    "Award",
    "Etudiants",
    "Alumni",
    "Vote",
    "Projets",
    "Innovation",
  ],
  authors: [{ name: "HELMo" }],
  creator: "HELMo",
  openGraph: {
    type: "website",
    locale: "fr_BE",
    url: "https://helmoentrepreneurshipaward.netlify.app",
    siteName: "HELMo Entrepreneurship Award",
    title: "HELMo Entrepreneurship Award",
    description:
      "Votez pour les meilleurs projets etudiants et alumni de HELMo !",
  },
  twitter: {
    card: "summary_large_image",
    title: "HELMo Entrepreneurship Award",
    description:
      "Votez pour les meilleurs projets etudiants et alumni de HELMo !",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a2e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${lexend.variable} font-sans`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg"
        >
          Aller au contenu principal
        </a>
        <MobileOnlyGuard>{children}</MobileOnlyGuard>
      </body>
    </html>
  );
}
