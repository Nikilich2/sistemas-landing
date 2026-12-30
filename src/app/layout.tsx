import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { PORTFOLIO_CONTENT, PROFILE_CONFIG } from "@/data/portfolio";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

function resolveSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || PROFILE_CONFIG.siteUrl;
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(normalized);
  } catch {
    return new URL(PROFILE_CONFIG.siteUrl);
  }
}

const resolvedSiteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: resolvedSiteUrl,
  title: {
    default: PORTFOLIO_CONTENT.es.meta.title,
    template: `%s | ${PROFILE_CONFIG.name}`,
  },
  description: PORTFOLIO_CONTENT.es.meta.description,
  keywords: [
    "sistemas a medida para negocios",
    "sistema para cafetería",
    "sistema de turnos belleza",
    "sistema de inversiones",
    "React Firebase Vercel",
    "custom business systems",
    "software portfolio",
  ],
  authors: [{ name: PROFILE_CONFIG.name, url: PROFILE_CONFIG.links.linkedin }],
  creator: PROFILE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    url: resolvedSiteUrl,
    siteName: `${PROFILE_CONFIG.name} — Sistemas a Medida`,
    title: PORTFOLIO_CONTENT.es.meta.title,
    description: PORTFOLIO_CONTENT.es.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: PORTFOLIO_CONTENT.es.meta.title,
    description: PORTFOLIO_CONTENT.es.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0F12" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('sistemas-landing-theme');
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
