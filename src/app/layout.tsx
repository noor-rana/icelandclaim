import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@rainbow-me/rainbowkit/styles.css";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Iceland Project ($ICE) | Official Token Unlock Registration Portal",
  description:
    "The official registration portal for ICE Token Unlock Program on BNB Smart Chain. Connect your wallet, verify eligibility, and secure your allocation.",
  keywords: [
    "Iceland Project",
    "ICE Token",
    "BNB Smart Chain",
    "Token Unlock",
    "Crypto",
    "Blockchain",
    "DeFi",
    "Registration",
  ],
  openGraph: {
    title: "Iceland Project ($ICE) | Official Token Unlock Registration Portal",
    description:
      "The official registration portal for ICE Token Unlock Program on BNB Smart Chain.",
    type: "website",
    siteName: "Iceland Project",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iceland Project ($ICE) | Official Token Unlock Registration Portal",
    description:
      "The official registration portal for ICE Token Unlock Program on BNB Smart Chain.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >

      <body>
        <Providers>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#0D1225",
                color: "#ededed",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                fontSize: "14px",
              },
              success: {
                iconTheme: { primary: "#34D399", secondary: "#0D1225" },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
