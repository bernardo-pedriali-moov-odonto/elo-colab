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
  instagram: "https://www.instagram.com/clinicaelo.colab",
  mapsUrl: "",
  // Inserir o endereço de incorporação do Google Maps após confirmar rua e número.
  mapsEmbedUrl: "",
  whatsappMessages: {
    hero: "Olá! Sou dentista e gostaria de consultar os valores para locação no ELO CoLab.",
    amber: "Olá! Sou dentista e gostaria de consultar o valor da locação do Consultório Âmbar no ELO CoLab.",
    bronze: "Olá! Sou dentista e gostaria de consultar o valor da locação do Consultório Bronze no ELO CoLab.",
    digitalLab: "Olá! Gostaria de saber mais sobre o fluxo do Laboratório Digital do ELO CoLab.",
    contact: "Olá! Vim pelo site do ELO CoLab e gostaria de conversar com a equipe.",
    general: "Olá! Gostaria de conhecer o ELO CoLab.",
  },
  // TODO: Validar lista exata de procedimentos permitidos e eventuais restrições com a clínica ELO.
  procedurePanel: {
    title: "Procedimentos e Especialidades Atendidas nas Salas",
    subtitle: "Estrutura para acompanhar diferentes ritmos e especialidades clínicas.",
    intro: "A estrutura atende dentistas de todas as especialidades, combinando ergonomia clínica, área de esterilização, periféricos opcionais — ultrassom, jato de bicarbonato, fotopolimerizador, bomba a vácuo portátil e RX portátil — e laboratório digital integrado.",
    categories: [
      { name: "Consultas, Avaliações e Planejamento", copy: "Anamnese, apresentação de casos e acompanhamento clínico (com suporte da mesa no Âmbar ou da sala de reunião no térreo)." },
      { name: "Odontologia Estética e Restauradora", copy: "Facetas, restaurações e procedimentos de alta precisão (com fotopolimerizador e suporte do laboratório digital)." },
      { name: "Reabilitação Oral e Prótese", copy: "Moldagens, escaneamento e provas com integração direta ao laboratório digital." },
      { name: "Prevenção e Clínica Geral", copy: "Profilaxia, raspagens e manutenção periódica (com ultrassom e jato de bicarbonato opcionais)." },
      { name: "Ortodontia e Alinhadores", copy: "Manutenções, controles periódicos e fluxo digital." },
      { name: "Procedimentos Clínicos e Especialidades", copy: "Endodontia, implantodontia, pequenas cirurgias e harmonização orofacial (com suporte de bomba a vácuo portátil e RX portátil conforme reserva)." },
    ],
    footer: "Tem uma demanda específica de equipamento ou especialidade? Fale com nossa equipe para verificar a estrutura ideal para o seu atendimento.",
  },
  interestOptions: leadInterests,
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
