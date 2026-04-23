import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { company, createMetadata } from "@/lib/site";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { StickyCta } from "@/components/marketing/sticky-cta";

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading"
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = createMetadata({
  title: "SocialMetrics | AI-Native Social Operations and Revenue Intelligence",
  description: company.longDescription,
  path: "/"
});

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <div className="grid-overlay fixed inset-0 -z-20 opacity-20" />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <StickyCta />
      </body>
    </html>
  );
}
