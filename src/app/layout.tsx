import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cogenesis.ai"),
  title: {
    default: "CoGenesis",
    template: "%s | CoGenesis",
  },
  description:
    "At the intersection of AI and life sciences, redefining the boundaries of human capability.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: "https://cogenesis.ai",
    siteName: "CoGenesis",
    title: "CoGenesis",
    description:
      "At the intersection of AI and life sciences, redefining the boundaries of human capability.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "CoGenesis Open Graph Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoGenesis",
    description:
      "At the intersection of AI and life sciences, redefining the boundaries of human capability.",
    images: ["/og-image.svg"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}