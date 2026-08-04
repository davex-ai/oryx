import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oryx",
  description: "One page for all your links.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
