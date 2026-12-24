import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, JetBrains_Mono } from "next/font/google";
import { asset, ogImage, profile, siteUrl } from "@/lib/site";
import "./globals.css";

// Three variable fonts, Latin subset only. The mono face is used for small
// labels, so it is not preloaded.
const display = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const title = `${profile.name} — ${profile.role}, ${profile.focus}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: title, template: `%s — ${profile.name}` },
  description: profile.description,
  keywords: [
    "Jash Garach",
    "Product Manager",
    "Mobile Product Manager",
    "Software Engineer",
    "Android Developer",
    "Flutter Developer",
    "Kotlin",
    "Java",
    "Dart",
    "Jetpack Compose",
    "Mobile Application Architect",
    "Hyderabad",
  ],
  authors: [{ name: profile.name, url: `${siteUrl}/` }],
  creator: profile.name,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "./",
    siteName: profile.name,
    title,
    description: profile.description,
    images: [{ ...ogImage, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
    images: [ogImage.url],
  },
  icons: {
    icon: [
      { url: asset("/assets/icon.svg"), type: "image/svg+xml" },
      { url: asset("/assets/favicon-32.png"), sizes: "32x32", type: "image/png" },
      { url: asset("/assets/favicon-192.png"), sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: asset("/assets/apple-touch-icon.png"), sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1012" },
  ],
};

// Runs before first paint: apply the saved theme, or the system preference.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
