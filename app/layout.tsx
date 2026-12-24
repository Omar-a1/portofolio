import type { Metadata } from "next";
import { Alexandria, Noto_Sans_Arabic, Inter } from "next/font/google";
import "./globals.css";

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-sans-arabic",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "عمر عبد الله | مطور واجهات وتطبيقات متكاملة",
  description: "الموقع الشخصي ومعرض أعمال عمر عبد الله - مطور Full Stack متكامل ومصمم واجهات حديثة ومريحة للعين.",
  icons: {
    icon: [
      { url: "/images/hero-avatar.png" },
      { url: "/icon.png" }
    ],
    apple: [
      { url: "/images/hero-avatar.png" }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body
        className={`${alexandria.variable} ${notoSansArabic.variable} ${inter.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
