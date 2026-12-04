import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getPracticeYears } from "./constants/links";

const practiceYears = getPracticeYears();

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dra. Natacha Pequeno | Advocacia Especializada - Família, DEPCA e Lei Maria da Penha",
  description:
    `Defesa Integrada em Direito de Família, Proteção Criminal Infantil (DEPCA) e Lei Maria da Penha. Mais de ${practiceYears} anos de prática jurídica humanizada, causas de alta complexidade, Professora Universitária e Conselheira CEDCA/AM.`,
  keywords: [
    "Dra Natacha Pequeno",
    "Advogada de Família Manaus",
    "Advocacia Criminal Infantil",
    "DEPCA Manaus",
    "Guarda dos Filhos",
    "Pensão Alimentícia",
    "Alienação Parental",
    "Lei Maria da Penha Manaus",
    "Violência Doméstica",
    "Medidas Protetivas",
    "CEDCA AM",
    "Direito de Família Amazonas"
  ],
  authors: [{ name: "Dra. Natacha Pequeno" }],
  openGraph: {
    title: "Dra. Natacha Pequeno | Advocacia Especializada",
    description: `Defesa Integrada: Família, DEPCA e Lei Maria da Penha. Causas de alta complexidade e +${practiceYears} anos de prática.`,
    images: [
      {
        url: "/natacha5.webp",
        width: 1200,
        height: 630,
        alt: "Dra. Natacha Pequeno - Advocacia Especializada",
      },
    ],
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#FDFCFB] text-[#221D27] font-sans antialiased selection:bg-[#48236B]/15 selection:text-[#48236B]">
        {children}
      </body>
    </html>
  );
}
