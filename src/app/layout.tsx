import type { Metadata } from "next";
import { AuthBootstrap } from "@/features/auth/AuthBootstrap";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vyomnix CMS",
  description: "Manage and publish client content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthBootstrap />
        {children}
      </body>
    </html>
  );
}
