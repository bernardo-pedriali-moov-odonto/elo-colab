import { ArrowDown, ArrowUpRight, Clock3, PackageCheck, ScanLine, Tag } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { AssetPlaceholder } from "@/components/sections/AssetPlaceholder";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { spaceMedia } from "@/config/media";

const proof = [
  { icon: Clock3, label: "Locação por hora ou período" },
  { icon: PackageCheck, label: "Descartáveis da sala inclusos" },
  { icon: ScanLine, label: "Laboratório Digital integrado" },
  { icon: Tag, label: "Até 55% OFF em marcas parceiras" },
];

export function Hero() {
  return (
    <section id="hero" data-nav-theme="light" className="relative overflow-hidden bg-[#F7F5F2]">
      <div className="relative pt-[calc(var(--elo-header-height)+1.25rem)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#514B46] md:hidden">
        <img src={`/images/${spaceMedia.lounge.file}`} alt="" loading="eager" decoding="async" className="h-full w-full object-cover object-center opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#514B46]/55 via-[#514B46]/75 to-[#514B46]/90" />
      </div>
      <div className="section-shell relative grid min-h-[calc(100svh-var(--elo-header-height)-1.25rem)] grid-cols-1 items-start gap-12 pb-8 md:min-h-[650px] md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-16 md:pb-14">
        <div className="relative z-10 min-w-0 py-4 md:py-6">
          <FadeIn><p className="editorial-label mb-6 !text-[#E8E4DF] md:!text-[#B28A67]">BROOKLIN PAULISTA · SÃO PAULO</p></FadeIn>
          <FadeIn delay={0.08}><h1 className="max-w-[650px] text-[clamp(3rem,5.4vw,5.8rem)] font-light leading-[.98] tracking-[-.055em] text-[#F7F5F2] md:text-[#514B46]">Um consultório<br />à altura do seu<br /><span className="display-serif italic text-[#D0C7BE] md:text-[#B28A67]">atendimento.</span></h1></FadeIn>
          <FadeIn delay={0.16}><p className="mt-7 max-w-xl text-base leading-7 text-[#F7F5F2]/90 md:text-lg md:text-[#7A7069]">Consultórios odontológicos de alto padrão no Brooklin Paulista, para dentistas de todas as especialidades. Locação por hora ou por período, com laboratório digital integrado no mesmo endereço.</p></FadeIn>
          <FadeIn delay={0.23} className="mt-8 flex min-w-0 flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <a href={whatsappUrl(siteConfig.whatsappMessages.hero)} target="_blank" rel="noreferrer" className="elo-cta inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-[#B28A67] px-6 py-4 text-[10px] font-medium uppercase tracking-[.14em] text-[#F7F5F2] transition-colors hover:bg-[#9C7756] focus-ring">Consultar disponibilidade pelo WhatsApp <ArrowUpRight size={15} /></a>
            <a href="#contact" className="elo-cta inline-flex min-h-12 items-center justify-center rounded-sm border border-[#F7F5F2]/70 px-6 py-4 text-[10px] font-medium uppercase tracking-[.14em] text-[#F7F5F2] transition-colors hover:bg-[#514B46] hover:text-[#F7F5F2] focus-ring md:border-[#514B46] md:text-[#514B46]">Agendar uma visita <ArrowDown size={14} /></a>
          </FadeIn>
        </div>
        <FadeIn delay={0.12} direction="left" className="relative hidden md:block">
          <div className="absolute -left-5 -top-5 hidden h-full w-full border border-[#D0C7BE] md:block" />
          <AssetPlaceholder priority filename={spaceMedia.lounge.file} label={spaceMedia.lounge.label} alt="Lounge do ELO CoLab com poltronas claras, mesas em madeira e iluminação natural" className="relative aspect-[4/3] min-h-[310px] md:aspect-[.92/1] md:min-h-[520px]" />
          <span className="absolute bottom-4 right-4 bg-[#F7F5F2]/90 px-4 py-2 text-[9px] uppercase tracking-[.18em] text-[#514B46]">ELO CoLab · Brooklin Paulista</span>
        </FadeIn>
      </div>
      </div>
      <div className="border-t border-[#D0C7BE] bg-[#F7F5F2]">
        <div className="section-shell grid grid-cols-2 divide-x divide-y divide-[#D0C7BE] sm:grid-cols-4 sm:divide-y-0">
          {proof.map(({ icon: Icon, label }) => <div key={label} className="flex min-h-[84px] items-center gap-3 px-3 py-4 first:pl-0 sm:px-5"><Icon size={17} strokeWidth={1.5} className="shrink-0 text-[#B28A67]" /><span className="max-w-[160px] text-[10px] leading-4 text-[#514B46]">{label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
