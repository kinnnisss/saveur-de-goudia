import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { DemoProvider } from "@/features/cart/demo-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";
import "./home.css";
import "./menu.css";
import "./basket.css";
import "./service.css";
import "./checkout.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Les Saveurs de Goudia — Une cuisine de famille à Dakar",
  description:
    "Des recettes transmises, une passion familiale et le plaisir de vous réunir autour d’un bon repas. Découvrez l’univers des Saveurs de Goudia à Dakar.",
  robots: { index: false, follow: false },
  applicationName: "Les Saveurs de Goudia",
  icons: { icon: { url: "/brand/icon-goudia.png", type: "image/png", sizes: "96x96" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8B2118",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${fraunces.variable}`}>
      <body>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <DemoProvider>
          <Header />
          {children}
          <Footer />
        </DemoProvider>
      </body>
    </html>
  );
}
