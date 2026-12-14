import type { Metadata } from "next";
import { AuthBootstrap } from "@/features/auth/AuthBootstrap";
import { ToastProvider } from "@/common/components/ToastProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Vinyas | CMS by Vyomnix",
  description: "Vinyas is the content management system by Vyomnix. Manage and publish website content from one workspace.",
  applicationName: "Vinyas",
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.png", type: "image/png", sizes: "512x512" }], apple: "/apple-icon.png" },
  openGraph: { title: "Vinyas | CMS by Vyomnix", description: "One CMS. Many expressions.", images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastProvider>
          <AuthBootstrap />
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
