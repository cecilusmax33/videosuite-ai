import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "VideoSuite AI — AI-Powered Video Creator Platform",
  description:
    "The modern AI-powered platform for video creators. Get AI assistance with Premiere Pro, DaVinci Resolve, script coverage, filmmaker meetups, and document analysis.",
  keywords: [
    "video editing",
    "AI",
    "Premiere Pro",
    "DaVinci Resolve",
    "script coverage",
    "filmmaker",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-dark-900 text-dark-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
