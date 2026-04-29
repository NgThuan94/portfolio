import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nguyen Thuan — Frontend Developer",
  description:
    "Frontend Developer specializing in Next.js, React, and HubSpot CMS. Building fast, accessible, and beautiful web experiences.",
  keywords: ["Frontend Developer", "Next.js", "React", "TypeScript", "HubSpot CMS", "GSAP"],
  authors: [{ name: "Nguyen Thuan" }],
  openGraph: {
    title: "Nguyen Thuan — Frontend Developer",
    description: "Building fast, accessible, and beautiful web experiences with Next.js, React & HubSpot CMS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
