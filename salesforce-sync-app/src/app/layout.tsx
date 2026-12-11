import type { Metadata } from "next";
import type React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Salesforce Commerce Cloud Synchronization | Sitecore Marketplace",
  description:
    "Full-screen Sitecore Marketplace app that synchronizes Salesforce Commerce Cloud products (Books, Bundles, Frameworks) into SitecoreAI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f6f7fb] text-[#141824] antialiased">
        {children}
      </body>
    </html>
  );
}
