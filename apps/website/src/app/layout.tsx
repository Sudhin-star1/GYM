import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LAVA FITNESS | Bharatpur-15, Chitwan",
  description:
    "TRAIN • BUILD • RISE. Memberships from 2,000/-. Free admission 15–25 Bhadra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#070709]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#070709] text-[#F3F4F6] antialiased">
        {children}
      </body>
    </html>
  );
}
