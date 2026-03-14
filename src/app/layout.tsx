import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Morgan - Full Stack Developer & UI/UX Designer",
  description: "Personal portfolio of Alex Morgan - A passionate Full Stack Developer and UI/UX Designer creating elegant digital experiences with clean code and thoughtful design.",
  keywords: ["Alex Morgan", "Portfolio", "Full Stack Developer", "UI/UX Designer", "Web Developer", "React", "Next.js"],
  authors: [{ name: "Alex Morgan" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Alex Morgan - Portfolio",
    description: "Full Stack Developer & UI/UX Designer Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan - Portfolio",
    description: "Full Stack Developer & UI/UX Designer Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
