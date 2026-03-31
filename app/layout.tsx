import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const nunito = localFont({
  src: [
    {
      path: "../public/font/static/Nunito-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/font/static/Nunito-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/font/static/Nunito-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/font/static/Nunito-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/font/static/Nunito-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/font/static/Nunito-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-nunito",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mega Message Baby & Kids",
  description: "Sentuhan Lembut, Perawatan Terbaik untuk Ibu dan Buah Hati",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
