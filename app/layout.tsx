import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TeachHub - Interactive Learning Platform",
  description: "A comprehensive teaching and learning platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
