import type { Metadata } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import { AuthProvider } from "@/features/auth/context/auth-context";
import { ThemeProvider } from "@/shared/providers/theme-provider";
import { Toaster } from "@/shared/ui-components/controls/sonner";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://electrohub.vercel.app"),
  title: {
    default: "ElectroHub — Level up your hub",
    template: "%s | ElectroHub",
  },
  description:
    "The dopest electronics marketplace for Gen-Z techies. Drop-ready. Always fresh. Verified gadgets for the culture.",
  keywords: [
    "gadgets",
    "electronics",
    "tech",
    "smartphones",
    "Gen Z",
    "marketplace",
  ],
  openGraph: {
    title: "ElectroHub — Level up your tech",
    description:
      "The premium electronics marketplace. Verified tech, exclusive drops, and more.",
    url: "https://electrohub.vercel.app",
    siteName: "ElectroHub",
    images: [
      {
        url: "/og-image-electrohub.png",
        width: 1200,
        height: 630,
        alt: "ElectroHub — Premium Electronics Marketplace",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ElectroHub — Level up your tech",
    description:
      "The premium electronics marketplace. Verified tech, exclusive drops, and more.",
    images: ["/og-image-electrohub.png"],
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
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground antialiased">
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster richColors position="top-right" />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
