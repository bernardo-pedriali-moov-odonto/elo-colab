import { useState } from "react";
import {
  Coffee,
  LockKeyhole,
  PackageCheck,
  ParkingCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Waves,
  Zap,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { spaceMedia } from "@/config/media";

const supportMedia = spaceMedia.sterilizationSupport;
const inclusions = [
  {
    icon: ParkingCircle,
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
    icon: Waves,
    title: "Área de esterilização",
    text: "Acesso completo à área de esterilização para apoiar o cuidado com seus materiais.",
  },
  {
    icon: Sparkles,
    title: "Sala de reunião no térreo",
    text: "Um ambiente privativo para conversar com pacientes e apresentar planejamentos.",
  },
];

const extras = [
  { icon: Stethoscope, title: "Ultrassom" },
  { icon: Waves, title: "Jato de bicarbonato" },
  { icon: Zap, title: "Fotopolimerizador" },
  { icon: ShieldCheck, title: "Bomba a vácuo portátil" },
  { icon: ShieldCheck, title: "RX portátil" },
];

function SterilizationSupport() {
  const [imageReady, setImageReady] = useState(false);
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <figure className="relative min-h-[205px] overflow-hidden border border-[#D0C7BE] bg-[#E8E4DF] md:min-h-[248px]">
      {!imageMissing && (
        <img
          src={`/images/${supportMedia.file}`}
          alt={supportMedia.label}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageReady(true)}
          onError={() => setImageMissing(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-[1.025] ${imageReady ? "opacity-100" : "opacity-0"}`}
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
      {imageReady && !imageMissing && <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#514B46]/80 to-transparent px-5 pb-4 pt-12">
        <span className="text-[9px] uppercase tracking-[.18em] text-[#F7F5F2]">
          {supportMedia.caption}
        </span>
      </figcaption>}
    </figure>
  );
}

export function Experience() {
  return (
    <section id="experience" data-nav-theme="light" className="bg-[#E8E4DF] py-24 md:py-32">
      <div className="section-shell">
        <FadeIn className="mb-12 max-w-3xl">
          <span className="editorial-label">ESTRUTURA COMPLETA</span>
          <h2 className="section-title mt-4">
            Tudo organizado para você focar{" "}
            <em className="italic text-[#B28A67]">exclusivamente no paciente.</em>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#7A7069]">
            Uma base cuidadosa para a rotina do dentista parceiro — com comodidades e áreas de apoio
            incluídas no período reservado.
          </p>
        </FadeIn>

        <div className="grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
          <FadeIn>
            <article className="h-full border border-[#D0C7BE] border-t-2 border-t-[#B28A67] bg-[#F7F5F2] p-7 md:p-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-[9px] uppercase tracking-[.2em] text-[#B28A67]">
                    Incluso na locação
                  </span>
                  <h3 className="mt-3 text-3xl">Uma base pronta para o seu dia.</h3>
                </div>
                <span className="border border-[#D0C7BE] px-3 py-2 text-[8px] uppercase tracking-[.15em] text-[#7A7069]">
                  Durante o período reservado
                </span>
              </div>

              <div className="mt-8 grid gap-x-6 sm:grid-cols-2">
                {inclusions.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-4 border-t border-[#D0C7BE]/70 py-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D0C7BE] text-[#B28A67]">
                      <Icon size={18} strokeWidth={1.5} />
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-[#514B46]">{title}</h4>
                      <p className="mt-1 text-xs leading-5 text-[#7A7069]">{text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-2 grid gap-4 md:grid-cols-[1fr_.82fr]">
                <div className="flex gap-4 border-t border-[#D0C7BE] pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B28A67]/50 bg-[#E8E4DF]/55 text-[#B28A67]">
                    <LockKeyhole size={18} strokeWidth={1.5} />
                  </span>
                  <div>
                    <span className="text-[8px] uppercase tracking-[.18em] text-[#B28A67]">
                      Diferencial ELO
                    </span>
                    <h4 className="mt-1 text-sm font-medium text-[#514B46]">Lockers individuais privativos</h4>
                    <p className="mt-1 text-xs leading-5 text-[#7A7069]">
                      Espaço individual para guardar materiais e pertences com
                      mais segurança e praticidade entre atendimentos. Incluídos como diferencial
                      para os parceiros.
                    </p>
                  </div>
                </div>
                <SterilizationSupport />
              </div>
            </article>
          </FadeIn>

          <FadeIn delay={0.08}>
            <article className="h-full border border-[#D0C7BE] bg-[#F7F5F2] p-7 md:p-9">
              <span className="text-[9px] uppercase tracking-[.2em] text-[#7A7069]">
                Recursos adicionais
              </span>
              <h3 className="mt-2 max-w-sm text-2xl leading-tight">
                Periféricos disponíveis para locação opcional
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#7A7069]">
                Disponíveis conforme reserva e disponibilidade.
              </p>
              <ul className="mt-6">
                {extras.map(({ icon: Icon, title }) => (
                  <li
                    key={title}
                    className="flex items-center gap-3 border-t border-[#D0C7BE]/70 py-4 text-sm text-[#514B46]"
                  >
                    <Icon size={16} strokeWidth={1.5} className="text-[#B28A67]" />
                    {title}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l border-[#B28A67] pl-4 text-[11px] leading-5 text-[#7A7069]">
                Consulte a equipe ELO ao reservar para confirmar a disponibilidade do equipamento
                para o seu atendimento.
              </p>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
