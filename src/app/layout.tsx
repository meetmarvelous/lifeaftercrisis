import type { Metadata } from "next";
import { Candal, Montserrat, Roboto } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_INFO } from "@/data/site-data";

const candal = Candal({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-candal",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.name} – ${SITE_INFO.tagline}`,
    template: `%s – ${SITE_INFO.name}`,
  },
  description:
    "Responding to people in State of Crisis within Our Communities, Single parents, Widows and Widowers Offering Bereavement Support.",
  icons: {
    icon: [
      { url: "/images/cropped-fav-icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/cropped-fav-icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/images/cropped-fav-icon-180x180.png",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} – ${SITE_INFO.tagline}`,
    description: SITE_INFO.mission,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${candal.variable} ${montserrat.variable} ${roboto.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1 overflow-x-hidden">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
