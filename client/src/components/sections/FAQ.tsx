import { FadeIn } from "@/components/FadeIn";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
const faqs = [
  ["Como funciona a locação dos consultórios?", "Os consultórios podem ser locados por hora ou por período. Consulte a equipe sobre disponibilidade, formatos e condições para o seu fluxo de atendimento."],
  ["O que está incluso na locação?", "Os descartáveis completos da sala clínica e bebidas e guloseimas na recepção para acolher seus pacientes estão inclusos."],
  ["Quais periféricos estão disponíveis?", "Ultrassom, jato de bicarbonato e fotopolimerizador podem ser locados opcionalmente, conforme disponibilidade."],
  ["Como funciona o Laboratório Digital?", "O ELO CoLab conta com escaneamento intraoral e impressão 3D de alta precisão para modelos, placas de bruxismo, inlays, onlays e coroas. Os serviços laboratoriais são contratados à parte."],
  ["É possível retirar o trabalho no mesmo período?", "Em casos compatíveis, escaneamento e entrega podem acontecer no mesmo período, mediante agendamento prévio."],
  ["O que é o programa de vantagens?", "Dentistas parceiros podem acessar condições comerciais exclusivas para compra de implantes e componentes protéticos, com descontos de até 55%. Os detalhes e marcas parceiras são apresentados presencialmente."],
  ["Onde fica o ELO CoLab?", "No Brooklin Paulista, Zona Sul de São Paulo. O endereço completo será informado pela equipe ao agendar sua visita."],
];
export function FAQ() {
  return <section id="faq" className="bg-[#F7F5F2] py-24 md:py-32"><div className="mx-auto max-w-4xl px-5 md:px-10"><FadeIn><span className="editorial-label">PARA COMEÇAR COM CLAREZA</span><h2 className="section-title mb-10 mt-5">Perguntas honestas,<br /><em className="italic text-[#B28A67]">respostas cuidadosas.</em></h2><Accordion type="single" collapsible>{faqs.map(([question, answer], index) => <AccordionItem key={question} value={`faq-${index}`} className="border-[#D0C7BE]"><AccordionTrigger className="text-left text-base text-[#514B46] hover:text-[#B28A67] md:text-lg">{question}</AccordionTrigger><AccordionContent className="max-w-2xl text-sm leading-7 text-[#7A7069]">{answer}</AccordionContent></AccordionItem>)}</Accordion></FadeIn></div></section>;
}
