import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vedant-pandey.vercel.app";
const siteTitle = "Vedant Pandey | Cloud Data Engineering Consultant";
const siteDescription =
  "Production-ready portfolio for Vedant Pandey, a Cloud Data Engineering Consultant specializing in Azure, Databricks, PySpark, SQL, ETL/ELT, CI/CD, observability, and scalable analytics platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Vedant Pandey"
  },
  description: siteDescription,
  keywords: [
    "Vedant Pandey",
    "Cloud Data Engineer",
    "Azure",
    "Databricks",
    "PySpark",
    "SQL",
    "ETL",
    "Data Engineering",
    "Bangalore"
  ],
  authors: [{ name: "Vedant Pandey" }],
  creator: "Vedant Pandey",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_IN"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07111f"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
