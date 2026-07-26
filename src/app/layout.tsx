import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figma Layout Guide | React Component Library",
  description: "Figma-style Columns, Rows, and Grid guides for React & Next.js web applications. Fixed viewport overlay or component-level bounding guides.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#090d16] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
