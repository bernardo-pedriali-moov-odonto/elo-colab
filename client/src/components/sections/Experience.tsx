import { useState } from "react";
import {
  Activity,
  Car,
  Coffee,
  Gauge,
  Lock,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wind,
  Zap,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";
import { spaceMedia } from "@/config/media";
import { assetUrl } from "@/lib/assets";

const supportMedia = spaceMedia.sterilizationSupport;
const inclusions = [
  {
    icon: Car,
    title: "Chegada com tranquilidade",
    text: "Vagas de estacionamento para os clientes ELO, com mais praticidade desde a chegada.",
  },
  {
    icon: Coffee,
    title: "Recepção acolhedora",
    text: "Bebidas e guloseimas para receber seus pacientes com conforto.",
  },
  {
    icon: PackageCheck,
    title: "Descartáveis completos",
    text: "Itens descartáveis da sala clínica incluídos durante o período reservado.",
  },
  {
    icon: ShieldCheck,
    title: "Área de esterilização",
    text: "Acesso completo à área de esterilização para apoiar o cuidado com seus materiais.",
  },
  {
    icon: Users,
    title: "Sala de reunião no térreo",
    text: "Um ambiente privativo para conversar com pacientes e apresentar planejamentos.",
  },
  {
    icon: Lock,
    title: "Lockers individuais privativos",
    text: "Espaço individual para guardar materiais e pertences com segurança e praticidade entre atendimentos.",
  },
];

const extras = [
  { icon: Activity, title: "Ultrassom" },
  { icon: Wind, title: "Jato de bicarbonato" },
  { icon: Zap, title: "Fotopolimerizador" },
  { icon: Gauge, title: "Bomba a vácuo portátil" },
  { icon: ScanLine, title: "RX portátil" },
];

function SterilizationSupport() {
  const [imageReady, setImageReady] = useState(false);
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <figure className="relative flex h-full flex-col overflow-hidden rounded-lg border border-[#D0C7BE] bg-[#F7F5F2]">
      <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#E8E4DF] lg:aspect-auto lg:min-h-[360px]">
        {!imageMissing && (
          <img
            src={assetUrl(`images/${supportMedia.file}`)}
            alt={supportMedia.label}
            loading="lazy"
            decoding="async"
            onLoad={() => setImageReady(true)}
            onError={() => setImageMissing(true)}
            className={`absolute inset-0 block h-full w-full object-cover object-center transition-opacity duration-300 ${imageReady ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {(!imageReady || imageMissing) && (
          <div className="image-placeholder absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
            <span className="mb-3 h-px w-8 bg-[#B28A67]" />
            <span className="text-[10px] uppercase tracking-[.18em] text-[#514B46]">
              {supportMedia.label}
            </span>
            <span className="mt-2 max-w-[230px] text-xs leading-5 text-[#7A7069]">
              {imageMissing ? "Fotografia do espaço em preparação" : "Carregando fotografia"}
            </span>
          </div>
        )}
      </div>
      {imageReady && !imageMissing && (
        <figcaption className="shrink-0 border-t border-[#D0C7BE] bg-[#F7F5F2] px-4 py-3 md:px-5">
          <span className="text-[9px] uppercase tracking-[.18em] text-[#514B46]">
            {supportMedia.caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

export function Experience() {
  return (
    <section id="experience" data-nav-theme="light" className="relative overflow-hidden bg-[#E8E4DF] py-12 md:py-14 lg:py-10">
      <EloCircleWatermark
        tone="bronze"
        className="-left-24 -top-20 w-[360px] -rotate-[14deg] opacity-[0.085] sm:w-[460px] lg:-left-28 lg:-top-24 lg:w-[540px]"
      />
      <div className="section-shell relative z-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          <FadeIn className="h-full lg:col-span-5">
            <SterilizationSupport />
          </FadeIn>

          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <FadeIn>
              <span className="editorial-label">ESTRUTURA COMPLETA</span>
              <h2 className="mt-2 max-w-2xl text-3xl font-normal leading-[1.08] md:text-4xl lg:text-[2.25rem]">
                Tudo organizado para você focar{" "}
                <em className="italic text-[#B28A67]">exclusivamente no paciente.</em>
              </h2>
              <p className="mt-2.5 max-w-2xl text-xs leading-5 text-[#7A7069] md:text-sm md:leading-6">
                Uma base cuidadosa para a rotina do dentista parceiro — com comodidades e áreas de apoio
                incluídas no período reservado.
              </p>
            </FadeIn>

            <FadeIn delay={0.05}>
              <article className="rounded-lg border border-[#D0C7BE] border-t-2 border-t-[#B28A67] bg-[#F7F5F2] p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-[.2em] text-[#B28A67]">
                      Incluso na locação
                    </span>
                    <h3 className="mt-1 text-xl md:text-2xl">Uma base pronta para o seu dia.</h3>
                  </div>
                  <span className="rounded-sm border border-[#D0C7BE] px-2.5 py-1 text-[8px] uppercase tracking-[.15em] text-[#7A7069]">
                    Durante o período reservado
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
                  {inclusions.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex items-start gap-3 border-t border-[#D0C7BE]/70 pt-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#D0C7BE] text-[#B28A67]">
                        <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-[13px] font-medium leading-snug text-[#514B46]">{title}</h4>
                        <p className="mt-0.5 text-[11px] leading-[1.45] text-[#7A7069]">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </FadeIn>

            <FadeIn delay={0.1}>
              <article className="rounded-lg border border-[#D0C7BE] bg-[#F7F5F2] px-4 py-3.5 md:px-5 md:py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal size={14} strokeWidth={1.5} className="text-[#B28A67]" aria-hidden="true" />
                    <span className="text-[9px] uppercase tracking-[.2em] text-[#7A7069]">
                      Recursos adicionais · Periféricos opcionais
                    </span>
                  </div>
                  <span className="text-[10px] text-[#7A7069]">
                    Conforme reserva e disponibilidade
                  </span>
                </div>

                <ul className="mt-3 flex flex-wrap gap-2">
                  {extras.map(({ icon: Icon, title }) => (
                    <li
                      key={title}
                      className="inline-flex items-center gap-2 rounded-md border border-[#D0C7BE]/80 bg-[#E8E4DF]/45 px-3 py-1.5 text-xs text-[#514B46]"
                    >
                      <Icon size={14} strokeWidth={1.5} className="shrink-0 text-[#B28A67]" aria-hidden="true" />
                      {title}
                    </li>
                  ))}
                </ul>

                <p className="mt-3 border-l border-[#B28A67] pl-3 text-[11px] leading-4 text-[#7A7069]">
                  Consulte a equipe ELO ao reservar para confirmar a disponibilidade do equipamento
                  para o seu atendimento.
                </p>
              </article>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
