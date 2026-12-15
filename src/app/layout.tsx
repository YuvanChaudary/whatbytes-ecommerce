import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whatbytes Store | Modern Mini E-Commerce",
  description:
    "Responsive e-commerce storefront featuring category, price, brand, and search filtering, dynamic product pages, and persistent shopping cart.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f5f7fb] text-slate-900 font-sans selection:bg-[#0758a8] selection:text-white">
        <CartProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
