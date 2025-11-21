import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Top Docs España | Gestión documental oficial en España",
    template: "%s | Top Docs España",
  },
  description:
    "Acompañamos a residentes y empresas en España con orientación profesional para pasaportes, DNI, NIE, permisos de conducir y residencias. Asesoramiento especializado para renovar permiso de residencia, sacar licencia de conducir, obtener pasaporte y más trámites oficiales.",
  keywords: [
    "Top Docs España",
    "gestión documental España",
    "renovar permiso de residencia",
    "sacar licencia de conducir",
    "obtener pasaporte",
    "sacar cita para pasaporte",
    "DNI España",
    "NIE España",
    "permiso de residencia",
    "licencia de conducir",
    "pasaporte español",
    "trámites oficiales España",
    "documentación española",
    "asistencia documental",
  ],
  authors: [{ name: "Top Docs España" }],
  creator: "Top Docs España",
  publisher: "Top Docs España",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://topdocs.es"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://topdocs.es",
    siteName: "Top Docs España",
    title: "Top Docs España | Gestión documental oficial en España",
    description:
      "Acompañamos a residentes y empresas en España con orientación profesional para pasaportes, DNI, NIE, permisos de conducir y residencias.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Top Docs España - Gestión documental oficial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top Docs España | Gestión documental oficial en España",
    description:
      "Acompañamos a residentes y empresas en España con orientación profesional para pasaportes, DNI, NIE, permisos de conducir y residencias.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
