import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mažieji talentai — Auginame talentą. Stipriname žmogų.",
  description:
    "Krepšinis, jaunimo sportas, stovyklos ir įtrauki Erasmus+ bendruomenė Kaune.",
  metadataBase: new URL("https://mazieji-talentai.lt"),
  openGraph: {
    title: "Mažieji talentai — Auginame talentą. Stipriname žmogų.",
    description:
      "Krepšinis, jaunimo sportas, stovyklos ir įtrauki Erasmus+ bendruomenė Kaune.",
    images: [
      {
        url: "/og-v2.png",
        width: 1536,
        height: 909,
        alt: "Mažieji talentai — jaunimo sporto bendruomenė.",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og-v2.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="lt">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
