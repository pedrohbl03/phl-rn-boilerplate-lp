import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PHL React Native Boilerplate | Production-Ready Mobile Apps",
  description: "A modern, scalable React Native boilerplate with Expo, TypeScript, Zustand, React Query, and best practices built-in. Start building production-ready mobile apps in minutes.",
  keywords: ["react native", "expo", "boilerplate", "typescript", "mobile development", "zustand", "react query"],
  authors: [{ name: "PHL" }],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "PHL React Native Boilerplate",
    description: "Production-ready React Native boilerplate with modern architecture",
    type: "website",
    images: [
      {
        url: "/hero-imagem.png",
        width: 1200,
        height: 630,
        alt: "PHL React Native Boilerplate Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PHL React Native Boilerplate",
    description: "Production-ready React Native boilerplate with modern architecture",
    images: ["/hero-imagem.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
