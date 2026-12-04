import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans-base",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif-base",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "The Unfinished Project Rescue",
  description:
    "Every unfinished project has a missing piece. Connect with people willing to share time, skills, tools, materials, workspace or connections to help you finish what you started.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
