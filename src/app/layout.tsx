import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/toaster";
import ReduxProvider from "@/providers/ReduxProvider";
import { DOMAIN } from "@/constants/enums";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: {
    default: "Mercando — Modern Online Marketplace",
    template: "%s — Mercando",
  },
  description:
    "Mercando is your modern online marketplace offering a seamless shopping experience with curated products, fast delivery, and excellent customer service.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mercando",
    title: "Mercando — Modern Online Marketplace",
    description:
      "Shop curated products with fast delivery and excellent customer service on Mercando.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mercando — Modern Online Marketplace",
    description:
      "Shop curated products with fast delivery and excellent customer service on Mercando.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} antialiased text-gray-700`}>
        <ClerkProvider
          telemetry={{ disabled: true }}
          appearance={{
            variables: {
              colorPrimary: "#e85a0c",
            },
          }}
        >
          <ReduxProvider>
            <Toaster />
            {children}
          </ReduxProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
