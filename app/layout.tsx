import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ShortlistProvider } from "@/components/shortlist-provider";
import { ShortlistDrawer } from "@/components/shortlist-drawer";
import { FloatingConcierge } from "@/components/floating-concierge";

export const metadata: Metadata = {
  title: "Atelier — Architectural Furniture & Quiet Craft",
  description:
    "Sculptural seating, monolithic stone tables, and precision steam-bent joinery crafted by Atelier Studio.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Atelier Studio",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-[100dvh] overflow-x-hidden antialiased selection:bg-zinc-900 selection:text-zinc-50 dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
        <ShortlistProvider>
          {children}
          <ShortlistDrawer />
          <FloatingConcierge />
        </ShortlistProvider>
      </body>
    </html>
  );
}
