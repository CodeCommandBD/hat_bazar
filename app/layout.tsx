import type { Metadata } from "next";
import localFont from 'next/font/local'

import "./globals.css";

const trebuchet = localFont({
  src: "../Fonts/Trebuc.ttf",
  variable: '--font-trebuchet',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'HatBazar online store',
    template: '%s - HatBazar online store',
  },
  description: 'Your one-stop shop for everything.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${trebuchet.variable} antialiased`}
        
      >
        {children}
      </body>
    </html>
  );
}
