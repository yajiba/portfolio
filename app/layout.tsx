import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/brand/favicon.ico", type: "image/x-icon" },
      { url: "/brand/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/brand/icon.png",
  },
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description: `${profile.name} — ${profile.identity} based in ${profile.location}. ${profile.introduction}`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
