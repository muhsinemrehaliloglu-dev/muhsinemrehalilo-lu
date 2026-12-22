import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://muhsinemre.com"),
  title: "Muhsin Emre Haliloğlu | Radyo Programcısı, DJ ve İçerik Üreticisi",
  description: "Muhsin Emre Haliloğlu'nun radyo, DJ, podcast ve dijital içerik çalışmalarını keşfedin. İş birlikleri ve iletişim.",
  openGraph: { title: "Muhsin Emre Haliloğlu", description: "Radyo Programcısı · DJ · Podcast Yayıncısı · Dijital İçerik Üreticisi", url: "https://muhsinemre.com", siteName: "Muhsin Emre Haliloğlu", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
