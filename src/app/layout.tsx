import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BLUE BOYS ABBETTU • Official Collective Foundation",
  description:
    "Official premium digital foundation for Blue Boys Abbettu — a 24-member team and community collective.",
  keywords: ["Blue Boys Abbettu", "Abbettu Collective", "Team Platform", "Digital Foundation"],
  authors: [{ name: "Blue Boys Abbettu" }],
};

export const viewport: Viewport = {
  themeColor: "#06080E",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sansFont.variable} ${monoFont.variable} dark`}>
      <body className="bg-background text-content-primary antialiased min-h-screen flex flex-col selection:bg-electric/25 selection:text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
