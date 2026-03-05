import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const notoSansTCBody = Noto_Sans_TC({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const notoSansTCHeading = Noto_Sans_TC({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emberandoak.example.com"),
  title: {
    default: "Ember & Oak | 奧斯汀現代美式炙烤餐廳",
    template: "%s",
  },
  description:
    "Ember & Oak 位於德州奧斯汀，主打高級而溫暖的現代美式炙烤料理，以柴火直烤、當季食材與精緻調酒聞名",
  keywords: [
    "Ember and Oak",
    "奧斯汀餐廳",
    "現代美式餐廳",
    "柴火料理",
    "精緻調酒",
  ],
  openGraph: {
    title: "Ember & Oak | 柴火炙烤風味，精緻餐桌體驗",
    description: "立即預約 Ember & Oak，體驗奧斯汀市中心的當季現代美式柴火料理",
    url: "https://emberandoak.example.com",
    siteName: "Ember & Oak",
    locale: "zh_TW",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`${notoSansTCBody.variable} ${notoSansTCHeading.variable} bg-brand-bg text-brand-text antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
