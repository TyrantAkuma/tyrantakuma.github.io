import type { Metadata, Viewport } from "next";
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
  title: "HARSHIT GUPTA // Computer Science Undergraduate & Early-Stage Founder",
  description:
    "Computer Science undergraduate at VIT Chennai. Software engineering, system design, InsurTech, FinTech, robotics, and embedded systems. Published patent contributor (Patent No. 202641105832).",
  keywords: [
    "Harshit Gupta",
    "Computer Science",
    "VIT Chennai",
    "InsurTech",
    "FinTech",
    "Software Engineering",
    "System Design",
    "Robotics",
    "Embedded Systems",
    "Patent 202641105832",
    "Workers' Connect",
  ],
  authors: [{ name: "Harshit Gupta" }],
  creator: "Harshit Gupta",
  openGraph: {
    title: "HARSHIT GUPTA // Computer Science Undergraduate & Early-Stage Founder",
    description:
      "InsurTech & FinTech | Software Engineering | System Design | Robotics & Embedded Systems | Computer Science Undergraduate at VIT Chennai",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#050505] text-[#F1F1F1] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
