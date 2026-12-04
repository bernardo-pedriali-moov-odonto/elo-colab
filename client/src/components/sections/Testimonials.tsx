import { ArrowUpRight, BadgePercent } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";

export function Testimonials() {
  return <section id="testimonials" data-nav-theme="light" className="relative overflow-hidden bg-[#F7F5F2] py-24 md:py-32">
    <EloCircleWatermark
      tone="bronze"
      className="-bottom-28 left-[12%] w-[340px] -rotate-[32deg] opacity-[0.075] sm:w-[440px] lg:-bottom-32 lg:left-[18%] lg:w-[500px]"
    />
    <div className="section-shell relative z-10"><FadeIn><article className="grid overflow-hidden border border-[#D0C7BE] bg-[#E8E4DF] md:grid-cols-[.82fr_1.18fr]">
      <div className="flex min-h-[280px] flex-col justify-center border-b border-[#D0C7BE] p-8 md:border-b-0 md:border-r md:p-12"><span className="text-[10px] uppercase tracking-[.22em] text-[#7A7069]">PROGRAMA DE VANTAGENS</span><p className="mt-6 text-[clamp(4rem,8vw,7.5rem)] font-light leading-none tracking-[-.06em] text-[#B28A67]">até 55%</p><span className="mt-4 text-sm uppercase tracking-[.18em] text-[#514B46]">off em marcas parceiras</span></div>
      <div className="flex flex-col justify-center p-8 md:p-14"><BadgePercent size={23} strokeWidth={1.4} className="text-[#B28A67]" /><h2 className="mt-5 max-w-xl text-3xl leading-tight md:text-4xl">Condições comerciais diferenciadas com grandes marcas do mercado.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-[#7A7069]">Dentistas parceiros do ELO CoLab contam com acesso a condições exclusivas para compra de <strong className="font-medium text-[#514B46]">implantes e componentes protéticos</strong> com até 55% de desconto em produtos de grandes marcas do mercado odontológico.</p><p className="mt-5 border-l border-[#B28A67] pl-4 text-xs leading-6 text-[#514B46]">Os detalhes do programa e a lista de marcas parceiras são apresentados presencialmente durante a sua visita.</p><a href="#contact" className="mt-8 inline-flex items-center gap-3 self-start border-b border-[#B28A67] pb-2 text-[10px] uppercase tracking-[.16em] text-[#514B46] hover:text-[#B28A67]">Agendar uma visita <ArrowUpRight size={14} /></a></div>
    </article></FadeIn></div>
  </section>;
}
