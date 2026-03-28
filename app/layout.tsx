import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Financial Sankey",
  description: "Interactive P&L flow visualization powered by Sankey diagrams",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full bg-gray-50">{children}</body>
    </html>
  );
}
