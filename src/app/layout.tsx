import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whatbytes Store",
  description: "Mini e-commerce storefront built with Next.js, TypeScript, and Tailwind CSS",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
