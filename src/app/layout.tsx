import type { Metadata } from "next";
import { Cabin, IBM_Plex_Sans_Arabic, Italiana, Tajawal } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { I18nProvider } from "@/components/providers/I18nProvider";
import "./globals.css";

const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-italiana",
});
const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cabin",
});
const plexAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["600", "700"],
  variable: "--font-plex-ar",
});
const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "Fizik Clinic — فيزيك | Beit Hanina",
  description:
    "Fizik Clinic: specialised physiotherapy in Beit Hanina — education, prevention and active patient involvement. Book your initial assessment.",
  icons: { icon: "/branding/icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${italiana.variable} ${cabin.variable} ${plexAr.variable} ${tajawal.variable}`}
    >
      <body className="min-h-screen bg-almond text-ink">
        <I18nProvider>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}
