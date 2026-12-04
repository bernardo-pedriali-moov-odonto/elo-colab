import { ArrowUpRight, MapPin, Sparkles, Workflow } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";

const pillars = [
  { icon: MapPin, title: "Localização estratégica", text: "No Brooklin Paulista, Zona Sul de São Paulo: conveniência para você e fácil acesso para seus pacientes." },
  { icon: Sparkles, title: "Pronto para atender", text: "Estrutura completa, descartáveis da sala e recepção acolhedora já inclusos na locação." },
  { icon: Workflow, title: "Fluxo integrado", text: "Laboratório Digital no mesmo endereço e condições comerciais exclusivas em grandes marcas." },
];

export function Specialist() {
  return <section id="specialist" data-nav-theme="light" className="relative overflow-hidden bg-[#E8E4DF] py-24 md:py-32">
    <EloCircleWatermark
      tone="bronze"
      className="-right-28 -top-24 w-[380px] rotate-[24deg] opacity-[0.085] sm:w-[500px] lg:-right-32 lg:-top-28 lg:w-[620px]"
    />
    <div className="section-shell relative z-10">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <FadeIn><span className="editorial-label">ESTRUTURA DE ALTO PADRÃO</span><h2 className="section-title mt-5 max-w-xl">Profissionalize sua rotina clínica <em className="italic text-[#B28A67]">sem assumir o custo fixo</em> de uma estrutura própria.</h2><p className="mt-6 max-w-lg text-sm leading-7 text-[#7A7069] md:text-base">Para dentistas que buscam deixar para trás consultórios improvisados ou estruturas limitadas. Um ambiente contemporâneo e acolhedor, condizente com a qualidade do seu atendimento.</p></FadeIn>
        <div className="grid gap-3 sm:grid-cols-3 lg:pt-12">{pillars.map(({ icon: Icon, title, text }, index) => <FadeIn key={title} delay={index * .08}><article className="h-full border border-[#D0C7BE] bg-[#F7F5F2] p-6 md:p-7"><span className="mb-8 flex h-10 w-10 items-center justify-center border border-[#B28A67]/40 text-[#B28A67]"><Icon size={18} strokeWidth={1.5} /></span><h3 className="text-xl">{title}</h3><p className="mt-3 text-xs leading-6 text-[#7A7069]">{text}</p></article></FadeIn>)}</div>
      </div>
      <a href="#contact" className="mt-10 inline-flex items-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#514B46] hover:text-[#B28A67]">Conheça o espaço <ArrowUpRight size={14} /></a>
    </div>
  </section>;
}
