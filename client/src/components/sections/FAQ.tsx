import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";

const faqs = [
  ["Como funciona a locação dos consultórios?", "Os consultórios podem ser locados por hora ou por período. Consulte a equipe sobre disponibilidade, formatos e condições para o seu fluxo de atendimento."],
  ["O que está incluso na locação?", "Os descartáveis completos da sala clínica e bebidas e guloseimas na recepção para acolher seus pacientes estão inclusos."],
  ["Quais periféricos estão disponíveis?", "Ultrassom, jato de bicarbonato e fotopolimerizador podem ser locados opcionalmente, conforme disponibilidade."],
  ["Como funciona o Laboratório Digital?", "O ELO CoLab conta com escaneamento intraoral e impressão 3D de alta precisão para modelos, placas de bruxismo, inlays, onlays e coroas. Os serviços laboratoriais são contratados à parte."],
  ["É possível retirar o trabalho no mesmo período?", "Em casos compatíveis, escaneamento e entrega podem acontecer no mesmo período, mediante agendamento prévio."],
  ["O que é o programa de vantagens?", "Dentistas parceiros podem acessar condições comerciais exclusivas para compra de implantes e componentes protéticos, com descontos de até 55%. Os detalhes e marcas parceiras são apresentados presencialmente."],
  ["Onde fica o ELO CoLab?", "Na R. Dr. Adhemar Queiroz de Moraes, 190 - Brooklin, São Paulo - SP, 04623-060 (Zona Sul de São Paulo), com estacionamento para clientes ELO no local."],
] as const;

export function FAQ() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  const toggleItem = (index: number) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section id="faq" data-nav-theme="light" className="relative overflow-hidden bg-[#F7F5F2] py-24 md:py-32 lg:py-16">
      <EloCircleWatermark
        tone="bronze"
        className="-right-24 -top-20 w-[360px] rotate-[40deg] opacity-[0.07] sm:w-[460px] lg:-right-32 lg:-top-24 lg:w-[560px]"
      />
      <div className="relative z-10 mx-auto max-w-4xl px-5 md:px-10 lg:max-w-7xl">
        <FadeIn>
          <span className="editorial-label">PARA COMEÇAR COM CLAREZA</span>
          <h2 className="section-title mb-10 mt-5 lg:mb-8 lg:mt-3 lg:text-5xl">
            Perguntas honestas,<br />
            <em className="italic text-[#B28A67]">respostas cuidadosas.</em>
          </h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:gap-y-3">
            {faqs.map(([question, answer], index) => {
              const isOpen = openItems.has(index);
              const panelId = `faq-panel-${index}`;
              const triggerId = `faq-trigger-${index}`;

              return (
                <article
                  key={question}
                  className="border border-[#D0C7BE] bg-[#E8E4DF]/25 transition-colors hover:border-[#B28A67]/60"
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="focus-ring flex w-full items-center justify-between gap-4 p-5 text-left text-base leading-snug text-[#514B46] md:p-6 lg:px-5 lg:py-4"
                    >
                      <span>{question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`shrink-0 text-[#B28A67] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="border-t border-[#D0C7BE]/60 px-5 pb-5 pt-3 md:px-6 md:pb-6 lg:px-5 lg:pb-4"
                    >
                      <p className="text-sm leading-7 text-[#7A7069]">{answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
