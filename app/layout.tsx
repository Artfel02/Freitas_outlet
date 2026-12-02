import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CartProvider } from "@/components/cart-provider";
import { StoreHeader } from "@/components/store-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Freitas Outlet — Tênis masculino, feminino e infantil",
    template: "%s | Freitas Outlet",
  },
  description:
    "Tênis masculinos, femininos e infantis com os melhores preços. Descubra as novidades da Freitas Outlet.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Freitas Outlet",
    title: "Freitas Outlet — Tênis masculino, feminino e infantil",
    description:
      "Tênis masculinos, femininos e infantis com os melhores preços.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-full">
        <CartProvider>
          <StoreHeader />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
