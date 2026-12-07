import { leadInterests } from "@shared/leads";
import { assetUrl } from "@/lib/assets";

export const siteConfig = {
  brand: "ELO CoLab",
  brandAssets: {
    horizontal: assetUrl("brand/logo-elo-colab-horizontal.png"),
    vertical: assetUrl("brand/logo-elo-colab-vertical.jpg"),
    favicon: assetUrl("brand/favicon-elo-colab.png"),
  },
  whatsappNumber: "5511998884465",
  whatsappDisplay: "(11) 99888-4465",
  address: "Brooklin Paulista · Zona Sul, São Paulo – SP",
  streetAddress: "R. Dr. Adhemar Queiroz de Moraes, 190 - Brooklin, São Paulo - SP, 04623-060",
  hours: "Horários a confirmar",
  instagram: "https://www.instagram.com/clinicaelo.colab",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=R.+Dr.+Adhemar+Queiroz+de+Moraes%2C+190+-+Brooklin%2C+S%C3%A3o+Paulo+-+SP%2C+04623-060",
  mapsEmbedUrl: "https://www.google.com/maps?q=R.+Dr.+Adhemar+Queiroz+de+Moraes,+190+-+Brooklin,+S%C3%A3o+Paulo+-+SP,+04623-060&output=embed",
  whatsappMessages: {
    hero: "Olá! Gostaria de consultar os valores para locação de consultório na ELO CoLab.",
    amber: "Olá! Gostaria de consultar os valores para locação do Consultório Âmbar na ELO CoLab.",
    bronze: "Olá! Gostaria de consultar os valores para locação do Consultório Bronze na ELO CoLab.",
    digitalLab: "Olá! Gostaria de saber mais sobre o fluxo do Laboratório Digital do ELO CoLab.",
    contact: "Olá! Gostaria de consultar os valores para locação de consultório na ELO CoLab.",
    general: "Olá! Gostaria de conhecer o ELO CoLab.",
  },
  interestOptions: leadInterests,
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
