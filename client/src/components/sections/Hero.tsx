import {
  ArrowDown,
  ArrowUpRight,
  Clock3,
  Coffee,
  LockKeyhole,
  PackageCheck,
  ParkingCircle,
  ScanLine,
  ShieldCheck,
  Users,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";
import { AssetPlaceholder } from "@/components/sections/AssetPlaceholder";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { spaceMedia } from "@/config/media";
import { assetUrl } from "@/lib/assets";

const proof = [
  { icon: Clock3, label: "Consultórios prontos por hora ou período" },
  { icon: PackageCheck, label: "Descartáveis inclusos na sala" },
  { icon: ParkingCircle, label: "Estacionamento para clientes ELO" },
  { icon: Coffee, label: "Recepção com bebidas e guloseimas" },
  { icon: ShieldCheck, label: "Área de esterilização de materiais" },
  { icon: Users, label: "Sala de reunião no piso térreo" },
  { icon: LockKeyhole, label: "Lockers privativos para parceiros" },
  { icon: ScanLine, label: "Laboratório digital integrado" },
];

export function Hero() {
  return (
    <section
      id="hero"
      data-nav-theme="light"
      className="relative overflow-hidden bg-[#F7F5F2] pt-[var(--elo-header-height)]"
    >
      <div className="flex flex-col justify-between md:min-h-[calc(100svh-var(--elo-header-height))]">
        <div className="relative flex flex-1 items-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#514B46] md:hidden"
          >
            <img
              src={assetUrl(`images/${spaceMedia.lounge.file}`)}
              alt=""
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#514B46]/55 via-[#514B46]/75 to-[#514B46]/90" />
          </div>
          <EloCircleWatermark
            tone="hero"
            className="-left-28 top-1/2 w-[420px] -translate-y-1/2 -rotate-[18deg] opacity-[0.085] sm:w-[540px] md:opacity-[0.075] lg:-left-36 lg:w-[680px]"
          />

          <div className="section-shell relative z-10 grid w-full grid-cols-1 items-center gap-8 py-10 md:grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)] md:gap-10 md:py-5 lg:gap-14 lg:py-6">
            <div className="relative z-10 min-w-0">
              <FadeIn>
                <p className="editorial-label mb-3 !text-[#E8E4DF] md:mb-4 md:!text-[#B28A67]">
                  BROOKLIN PAULISTA · SÃO PAULO
                </p>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h1 className="max-w-[580px] text-[clamp(2.25rem,3.4vw,3.55rem)] font-light leading-[1.04] tracking-[-.045em] text-[#F7F5F2] md:text-[#514B46]">
                  Um consultório à altura do seu atendimento,{" "}
                  <span className="display-serif italic text-[#D0C7BE] md:text-[#B28A67]">
                    no Brooklin Paulista
                  </span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p className="mt-4 max-w-lg text-sm leading-6 text-[#F7F5F2]/90 md:mt-5 md:text-[15px] md:leading-7 md:text-[#7A7069] lg:text-base">
                  Consultórios odontológicos de alto padrão no Brooklin Paulista, para dentistas de todas as especialidades. Locação por hora ou por período, com laboratório digital integrado no mesmo endereço.
                </p>
              </FadeIn>
              <FadeIn
                delay={0.23}
                className="mt-6 flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-7"
              >
                <a
                  href={whatsappUrl(siteConfig.whatsappMessages.hero)}
                  target="_blank"
                  rel="noreferrer"
                  className="elo-cta inline-flex min-h-11 items-center justify-center gap-2.5 rounded-sm bg-[#B28A67] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[.14em] text-[#F7F5F2] transition-colors hover:bg-[#9C7756] focus-ring"
                >
                  Consultar valor <ArrowUpRight size={15} />
                </a>
                <a
                  href="#contact"
                  className="elo-cta inline-flex min-h-11 items-center justify-center gap-2.5 rounded-sm border border-[#F7F5F2]/70 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[.14em] text-[#F7F5F2] transition-colors hover:bg-[#514B46] hover:text-[#F7F5F2] focus-ring md:border-[#514B46] md:text-[#514B46]"
                >
                  Agendar uma visita <ArrowDown size={14} />
                </a>
              </FadeIn>
            </div>

            <FadeIn
              delay={0.12}
              direction="left"
              className="relative hidden md:block md:pl-4 md:pt-4"
            >
              <div className="relative">
                <div className="absolute -left-4 -top-4 h-full w-full border border-[#D0C7BE]" />
                <AssetPlaceholder
                  priority
                  filename={spaceMedia.lounge.file}
                  label={spaceMedia.lounge.label}
                  alt="Lounge do ELO CoLab com poltronas claras, mesas em madeira e iluminação natural"
                  className="relative w-full md:h-[clamp(270px,45svh,440px)] lg:h-[clamp(300px,49svh,480px)]"
                />
                <span className="absolute bottom-3.5 right-3.5 bg-[#F7F5F2]/90 px-3.5 py-1.5 text-[9px] uppercase tracking-[.18em] text-[#514B46]">
                  ELO CoLab · Brooklin Paulista
                </span>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="shrink-0 border-t border-[#D0C7BE] bg-[#F7F5F2]">
          <div className="section-shell py-5 md:py-4 lg:py-5">
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-3.5">
              {proof.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 py-0.5">
                  <Icon
                    size={16}
                    strokeWidth={1.45}
                    className="shrink-0 text-[#B28A67]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-light leading-snug text-[#514B46] md:text-[11px] xl:text-xs">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
