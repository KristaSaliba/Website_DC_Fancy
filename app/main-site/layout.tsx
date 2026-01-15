import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/header";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Darius Cubed",
  description: "Building Legacy Through Strategic Investments, Venture Builds and Equity Partnerships",
};

export default function MainSiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${geistMono.variable} antialiased`}>
      <Header />
      {children}
    </div>
  );
}
