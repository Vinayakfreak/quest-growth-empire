import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Srishti & Abhishek | A Royal Wedding in Lucknow",
  description: "With the blessings of our families, join us to celebrate Srishti and Abhishek in Lucknow, 18 January 2027.",
  openGraph: { title: "Srishti & Abhishek", description: "A royal wedding celebration in Lucknow · 18 January 2027", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}