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
  {
    icon: LockKeyhole,
    title: "Lockers individuais privativos",
    text: "Espaço individual para guardar materiais e pertences com mais segurança e praticidade entre atendimentos. Incluídos como diferencial para os parceiros.",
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
    <figure className="relative border border-[#D0C7BE] bg-[#E8E4DF]">
      {!imageMissing && (
        <img
          src={`/images/${supportMedia.file}`}
          alt={supportMedia.label}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageReady(true)}
          onError={() => setImageMissing(true)}
          className={`block h-auto w-full object-contain transition-opacity duration-300 ${imageReady ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {(!imageReady || imageMissing) && (
        <div className={`image-placeholder flex flex-col items-center justify-center p-5 text-center ${imageMissing ? "relative min-h-[240px]" : "absolute inset-0"}`}>
          <span className="mb-3 h-px w-8 bg-[#B28A67]" />
          <span className="text-[10px] uppercase tracking-[.18em] text-[#514B46]">
            {supportMedia.label}
          </span>
          <span className="mt-2 max-w-[230px] text-xs leading-5 text-[#7A7069]">
            {imageMissing ? "Fotografia do espaço em preparação" : "Carregando fotografia"}
          </span>
        </div>
      )}
      {imageReady && !imageMissing && <figcaption className="border-t border-[#D0C7BE] px-5 py-4">
        <span className="text-[9px] uppercase tracking-[.18em] text-[#514B46]">
          {supportMedia.caption}
        </span>
      </figcaption>}
    </figure>
  );
}

export function Experience() {
  return (
    <section id="experience" data-nav-theme="light" className="bg-[#E8E4DF] py-14 md:py-20">
      <div className="section-shell">
        <div className="grid gap-5 md:gap-6 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:items-start">
          <FadeIn className="lg:col-start-2 lg:row-start-1">
            <div className="max-w-3xl">
              <span className="editorial-label">ESTRUTURA COMPLETA</span>
              <h2 className="section-title mt-4">
                Tudo organizado para você focar{" "}
                <em className="italic text-[#B28A67]">exclusivamente no paciente.</em>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#7A7069]">
                Uma base cuidadosa para a rotina do dentista parceiro — com comodidades e áreas de apoio
                incluídas no período reservado.
              </p>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-start-1 lg:row-start-1 lg:row-span-3 lg:pt-1">
            <SterilizationSupport />
          </FadeIn>

          <FadeIn className="lg:col-start-2 lg:row-start-2">
            <article className="border border-[#D0C7BE] border-t-2 border-t-[#B28A67] bg-[#F7F5F2] p-6 md:p-8">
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

              <div className="mt-6 grid gap-x-6 sm:grid-cols-2">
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
            </article>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-start-2 lg:row-start-3">
            <article className="border border-[#D0C7BE] bg-[#F7F5F2] p-6 md:p-8">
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
