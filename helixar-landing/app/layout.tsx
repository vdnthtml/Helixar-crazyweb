import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { MemoryParticles } from "@/components/ui/MemoryParticles";
import { PersistentMemoryIndicator } from "@/components/ui/PersistentMemoryIndicator";
import { ScrollSkew } from "@/components/ui/ScrollSkew";
import { ExposedGrid } from "@/components/ui/ExposedGrid";

export const metadata: Metadata = {
  title: "Helixar | Agent Factory",
  description: "Your agents forget everything. Ours never do. Build, deploy, and manage AI agents that improve themselves.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Geist:wght@300;400;500;600;700;800&family=Geist+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "var(--font-ui)", background: "var(--bg-base)" }}>
        <ExposedGrid />
        <MemoryParticles />
        <ScrollSkew>
          {children}
        </ScrollSkew>
        <PersistentMemoryIndicator />
      </body>
    </html>
  );
}
