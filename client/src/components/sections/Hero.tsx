import { ArrowDown, ArrowUpRight, Clock3, PackageCheck, ScanLine, Tag } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { AssetPlaceholder } from "@/components/sections/AssetPlaceholder";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

const proof = [
  { icon: Clock3, label: "Locação por hora ou período" },
  { icon: PackageCheck, label: "Descartáveis da sala inclusos" },
  { icon: ScanLine, label: "Laboratório Digital integrado" },
  { icon: Tag, label: "Até 55% OFF em marcas parceiras" },
];

export function Hero() {
  return (
    <section id="hero" data-nav-theme="light" className="relative overflow-hidden bg-[#F7F5F2] pt-28 md:pt-32">
      <div className="section-shell grid min-h-[650px] grid-cols-1 items-center gap-12 pb-16 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-16 md:pb-20">
        <div className="relative z-10 min-w-0 py-8 md:py-14">
          <FadeIn><p className="editorial-label mb-6">BROOKLIN PAULISTA · SÃO PAULO</p></FadeIn>
          <FadeIn delay={0.08}><h1 className="max-w-[650px] text-[clamp(3rem,5.4vw,5.8rem)] font-light leading-[.98] tracking-[-.055em] text-[#514B46]">Um consultório<br />à altura do seu<br /><span className="display-serif italic text-[#B28A67]">atendimento.</span></h1></FadeIn>
          <FadeIn delay={0.16}><p className="mt-7 max-w-xl text-base leading-7 text-[#7A7069] md:text-lg">Consultórios odontológicos de alto padrão no Brooklin Paulista, para dentistas de todas as especialidades. Locação por hora ou por período, com laboratório digital integrado no mesmo endereço.</p></FadeIn>
          <FadeIn delay={0.23} className="mt-8 flex min-w-0 flex-col gap-3 sm:grid sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <a href={whatsappUrl(siteConfig.whatsappMessages.hero)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-[#B28A67] px-6 py-4 text-[10px] font-medium uppercase tracking-[.14em] text-[#F7F5F2] transition-colors hover:bg-[#9C7756] focus-ring">Consultar disponibilidade pelo WhatsApp <ArrowUpRight size={15} /></a>
            <a href="#contact" className="inline-flex min-h-12 items-center justify-center border border-[#514B46] px-6 py-4 text-[10px] font-medium uppercase tracking-[.14em] text-[#514B46] transition-colors hover:bg-[#514B46] hover:text-[#F7F5F2] focus-ring">Agendar uma visita <ArrowDown size={14} /></a>
          </FadeIn>
        </div>
        <FadeIn delay={0.12} direction="left" className="relative">
          <div className="absolute -left-5 -top-5 hidden h-full w-full border border-[#D0C7BE] md:block" />
          <AssetPlaceholder priority filename="hero-clinica.jpg" label="Ambiente ELO CoLab" alt="Recepção do ELO CoLab com balcão em pedra clara e acabamentos em madeira" className="relative aspect-[4/3] min-h-[310px] md:aspect-[.92/1] md:min-h-[520px]" />
          <span className="absolute bottom-4 right-4 bg-[#F7F5F2]/90 px-4 py-2 text-[9px] uppercase tracking-[.18em] text-[#514B46]">ELO CoLab · Brooklin Paulista</span>
        </FadeIn>
      </div>
      <div className="border-t border-[#D0C7BE] bg-[#F7F5F2]">
        <div className="section-shell grid grid-cols-2 divide-x divide-y divide-[#D0C7BE] sm:grid-cols-4 sm:divide-y-0">
          {proof.map(({ icon: Icon, label }) => <div key={label} className="flex min-h-[84px] items-center gap-3 px-3 py-4 first:pl-0 sm:px-5"><Icon size={17} strokeWidth={1.5} className="shrink-0 text-[#B28A67]" /><span className="max-w-[160px] text-[10px] leading-4 text-[#514B46]">{label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
