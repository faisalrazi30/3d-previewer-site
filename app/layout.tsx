import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Immersive 3D Interior Portfolio",
  description: "Scrollytelling 3D interior design portfolio with hotspots + video."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}

