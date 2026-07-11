import type { Metadata } from "next";
import { Almarai, Manrope } from "next/font/google";
import "./globals.css";

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-almarai",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mycoifeur.com.sa"),
  other: {
    "facebook-domain-verification": "2tdveql2yc236cfzujaxyn3rca81jb",
  },
  title: {
    default: "ماي كوفير | صالونك في بيتك",
    template: "%s | ماي كوفير",
  },
  description:
    "ماي كوفير منصة لخدمات التجميل والعناية المنزلية، تصلكِ أينما كنتِ داخل المملكة العربية السعودية.",
  keywords: [
    "ماي كوفير",
    "خدمات تجميل",
    "صالون منزلي",
    "العناية بالشعر",
    "العناية بالبشرة",
    "حجز خدمات تجميل",
    "My Coifeur",
  ],
  authors: [{ name: "My Coifeur", url: "https://mycoifeur.com.sa" }],
  creator: "My Coifeur",
  publisher: "My Coifeur",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "/",
    siteName: "My Coifeur",
    title: "ماي كوفير | صالونك في بيتك",
    description: "خدمات تجميل وعناية منزلية متكاملة تصلكِ أينما كنتِ.",
    images: [
      {
        url: "/images/herosec.jpg",
        width: 1200,
        height: 630,
        alt: "ماي كوفير - صالونك في بيتك",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ماي كوفير | صالونك في بيتك",
    description: "خدمات تجميل وعناية منزلية متكاملة تصلكِ أينما كنتِ.",
    images: ["/images/herosec.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${almarai.variable} ${manrope.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}