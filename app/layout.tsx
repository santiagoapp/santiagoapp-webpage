import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Armonia Website",
  description: "A modern website built with Next.js and deployed on Google Cloud Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
