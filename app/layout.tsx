import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";

const koLab = localFont({
  src: "../public/KOLab-Bold.woff2",
  variable: "--font-ko-lab",
  weight: "700",
  display: "swap",
});

const koSans = localFont({
  src: "../public/KOSans-Bold.woff2",
  variable: "--font-ko-sans",
  weight: "700",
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
        className={`${koLab.variable} ${koSans.variable} ${inter.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
