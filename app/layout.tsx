import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { seo, siteUrl } from "./lib/seo";

/**
 * A tipografia da marca não estava a ser carregada.
 *
 * O `tailwind.config.js` declara ['Avenir Next', 'Inter', 'system-ui'] e nada
 * neste ficheiro trazia nenhuma das duas. Num Mac via-se Avenir Next, porque
 * está instalada no sistema; em Windows e Android caía em system-ui e a marca
 * mudava de cara conforme o aparelho de quem a via — sem erro nenhum à vista.
 * A Avenir Next continua à frente na pilha para quem a tem; isto só fecha o
 * buraco de quem não a tem.
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const ogImage = `${siteUrl}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: seo.siteName,
  title: {
    default: seo.title,
    template: `%s — ${seo.siteName}`
  },
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: "Gustavo Amorim" }],
  creator: "Gustavo Amorim",
  publisher: seo.siteName,
  category: "Business software",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: "/",
    siteName: seo.siteName,
    locale: seo.locale,
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Complexidade Simples — sistemas sob medida para operações reais"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [ogImage]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: "/complexidade-simples-mark.png",
    apple: "/complexidade-simples-mark.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`scroll-smooth ${inter.variable}`}>
      <body className="font-sans text-brand-ink antialiased">
        {children}
      </body>
    </html>
  );
}
