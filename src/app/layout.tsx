import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Avazent | Nuclear energy",
  description:
    "Beyond advisory. Focused on outcomes. Strategy and execution support for nuclear programmes, projects, and investment decisions.",
  openGraph: {
    title: "Avazent | Nuclear energy",
    description:
      "Beyond advisory. Focused on outcomes. Strategy and execution support for nuclear programmes, projects, and investment decisions.",
    url: "https://www.avazent.com/",
    siteName: "Avazent",
    images: [{ url: "https://www.avazent.com/images/og.jpg", width: 1200, height: 630 }],
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={openSans.className}>
        {children}
      </body>
    </html>
  );
}
