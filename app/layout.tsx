import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import GlobalProgress from "@/components/GlobalProgress";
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
  title: "TopNotch Solutions",
  applicationName: "TopNotch Solutions",
  description: "TopNotch Solutions provides content strategy, design, web development, marketing, and business support.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <GlobalProgress />
        {children}
      </body>
    </html>
  );
}
