import "./globals.css";
import "../Webfonts/fontiran.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "کاتالوگ آرکات",
  description: "RCUT Catalog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-IRANYekanX">{children}</body>
    </html>
  );
}
