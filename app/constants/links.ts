export function getPracticeYears(date: Date = new Date()): number {
  const startYear = 2016;
  const startMonth = 10; // Novembro (0-indexado: 0 = jan, 10 = nov)
  let years = date.getFullYear() - startYear;
  if (date.getMonth() < startMonth) {
    years -= 1;
  }
  return Math.max(0, years);
}

export const SITE_CONFIG = {
  name: "Dra. Natacha Pequeno",
  title: "Advocacia Especializada | Família, DEPCA e Lei Maria da Penha",
  whatsappNumber: "5592984640935",
  whatsappDisplay: "(92) 98464-0935",
  instagramHandle: "natachapequeno",
  instagramUrl: "https://instagram.com/natachapequeno",
  location: "Manaus - AM (Atendimento Presencial e Online em todo o Brasil)",
  defaultWhatsAppMessage:
    "Olá, Dra. Natacha Pequeno! Acessei seu site e gostaria de agendar uma consulta sobre Direito de Família, DEPCA ou Lei Maria da Penha.",
  getWhatsAppUrl: (customMessage?: string) => {
    const text = encodeURIComponent(
      customMessage ||
        "Olá, Dra. Natacha Pequeno! Acessei seu site e gostaria de orientação jurídica especializada para o meu caso."
    );
    return `https://api.whatsapp.com/send?phone=5592984640935&text=${text}`;
  },
  getAppWhatsAppUrl: (customMessage?: string) => {
    const text = encodeURIComponent(
      customMessage ||
        "Olá, Dra. Natacha Pequeno! Acessei seu site e gostaria de orientação jurídica especializada para o meu caso."
    );
    return `whatsapp://send?phone=5592984640935&text=${text}`;
  },
};
