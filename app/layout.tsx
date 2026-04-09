import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CallProvider } from "@/components/call-provider";
import { CallOverlay } from "@/components/call-overlay";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WOYM — What's On Your Mind",
  description:
    "Schedule future voice conversations with an AI agent on any topic.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <CallProvider>
          {children}
          <CallOverlay />
        </CallProvider>
      </body>
    </html>
  );
}
