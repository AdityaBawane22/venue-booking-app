import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "VenueBook Nagpur — Banquet Halls, Lawns & Party Venues",
    template: "%s | VenueBook Nagpur",
  },
  description:
    "Discover and book banquet halls, lawns, and party venues in Nagpur for weddings, birthdays, and corporate events. Call now to book.",
  keywords: [
    "venue booking Nagpur",
    "banquet hall Nagpur",
    "wedding venue Nagpur",
    "party hall Nagpur",
    "lawn Nagpur",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
