import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-headings",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Degree Wala Natural Juices | 100% Natural, Fresh & Served with Passion",
  description:
    "Degree Wala Natural Juices is Nellore's trending student-led startup by Bharath, serving 100% pure cold-pressed fruit juices in custom budget-friendly bottles. Zero refined sugar, zero preservatives.",
  keywords:
    "degree wala, degree wala juices, it's me bharath, nellore juices, student startup nellore, fresh juices nellore, watermelon juice, seasonal mango, honey grapes, badam milk, crowd funding juices",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
