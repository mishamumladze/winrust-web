import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/ibm-plex-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { getTranslations, locale, messages } from "@/i18n/server";
import { Footer } from "@/components/ui/footer";
import { IntlProvider } from "@/components/ui/intl-provider";
import { Navbar } from "@/components/ui/navbar";
import { site } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · WinRust",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "WinRust contributors", url: site.github.url }],
  creator: "WinRust contributors",
  publisher: "WinRust contributors",
  category: "technology",
  keywords: [
    "WinRust",
    "Windows shell replacement",
    "Rust taskbar",
    "Rust file manager",
    "NTFS search",
    "Windows 11 taskbar",
    "Task Manager in Rust",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    title: site.title,
    description: site.description,
    images: [
      {
        url: site.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "WinRust — Your Windows, minus the bloat.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.defaultOgImage],
  },
  icons: {
    icon: [
      { url: "/brand/winrust-logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f2ede3",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const t = getTranslations("components.navbar");

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-bone text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <IntlProvider locale={locale} messages={messages}>
          <a className="skip-link" href="#main-content">
            {t("skip")}
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <Toaster position="bottom-right" toastOptions={{ duration: 2600 }} />
        </IntlProvider>
      </body>
    </html>
  );
}
