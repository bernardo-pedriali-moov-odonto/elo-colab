import { leadInterests } from "@shared/leads";

export const siteConfig = {
  brand: "ELO CoLab",
  brandAssets: {
    horizontal: "/brand/logo-elo-colab-horizontal.png",
    vertical: "/brand/logo-elo-colab-vertical.jpg",
    favicon: "/brand/favicon-elo-colab.png",
  },
  whatsappNumber: "5511974645055",
  whatsappDisplay: "(11) 97464-5055",
  address: "Brooklin Paulista · Zona Sul, São Paulo – SP",
  streetAddress: "Endereço completo a confirmar",
  hours: "Horários a confirmar",
  instagram: "https://www.instagram.com/clinicaelo.colab/",
  mapsUrl: "",
  // Inserir o endereço de incorporação do Google Maps após confirmar rua e número.
  mapsEmbedUrl: "",
  whatsappMessages: {
    hero: "Olá! Sou dentista e gostaria de consultar a disponibilidade do ELO CoLab.",
    amber: "Olá! Gostaria de consultar a disponibilidade do Consultório Âmbar no ELO CoLab.",
    bronze: "Olá! Gostaria de consultar a disponibilidade do Consultório Bronze no ELO CoLab.",
    digitalLab: "Olá! Gostaria de saber mais sobre o fluxo do Laboratório Digital do ELO CoLab.",
    contact: "Olá! Vim pelo site do ELO CoLab e gostaria de conversar com a equipe.",
    general: "Olá! Gostaria de conhecer o ELO CoLab.",
  },
  interestOptions: leadInterests,
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
