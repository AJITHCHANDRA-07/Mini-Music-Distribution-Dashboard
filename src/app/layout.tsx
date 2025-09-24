import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MusicDist - Music Distribution Dashboard",
  description: "Professional music distribution platform for artists and labels. Upload, manage, and distribute your music to streaming platforms worldwide.",
  keywords: ["music distribution", "streaming", "artist dashboard", "music upload", "digital distribution"],
  authors: [{ name: "MusicDist Team" }],
  creator: "MusicDist",
  publisher: "MusicDist",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://musicdist.com'),
  openGraph: {
    title: "MusicDist - Music Distribution Dashboard",
    description: "Professional music distribution platform for artists and labels.",
    type: "website",
    locale: "en_US",
    siteName: "MusicDist",
  },
  twitter: {
    card: "summary_large_image",
    title: "MusicDist - Music Distribution Dashboard",
    description: "Professional music distribution platform for artists and labels.",
    creator: "@musicdist",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#7c3aed" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <div id="root" className="min-h-screen">
            {children}
          </div>
        </ThemeProvider>
        
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-purple-600 text-white px-4 py-2 rounded-md z-50 focus-ring"
        >
          Skip to main content
        </a>
      </body>
    </html>
  );
}
