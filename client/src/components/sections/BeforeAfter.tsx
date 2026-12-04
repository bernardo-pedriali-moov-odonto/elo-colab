import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";
import { AssetPlaceholder } from "@/components/sections/AssetPlaceholder";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { spaceMedia } from "@/config/media";

const rooms = [
  { name: "Consultório Âmbar", badge: "MAIOR · COM MESA", media: spaceMedia.amber, description: "Ambiente mais amplo, equipado com mesa dedicada para acolhimento, anamnese e apresentação de planos de tratamento. Ideal para consultas mais longas, reabilitações e atendimentos que pedem espaço adicional.", message: siteConfig.whatsappMessages.amber, number: "01" },
  { name: "Consultório Bronze", badge: "COMPACTO · SEM MESA", media: spaceMedia.bronze, description: "Layout compacto, sem mesa de atendimento, pensado para a fluidez dos procedimentos clínicos. Todo parceiro que loca o Bronze tem acesso à sala de reunião no piso térreo para conversar com privacidade, realizar anamneses e apresentar planos de tratamento aos seus pacientes.", message: siteConfig.whatsappMessages.bronze, number: "02" },
];
export function BeforeAfter() {
  return <section id="results" data-nav-theme="light" className="relative overflow-hidden bg-[#F7F5F2] py-24 md:py-32">
    <EloCircleWatermark
      tone="bronze"
      className="-bottom-36 -left-32 w-[420px] -rotate-[28deg] opacity-[0.07] sm:w-[560px] lg:-bottom-44 lg:-left-36 lg:w-[740px]"
    />
    <div className="section-shell relative z-10">
      <FadeIn className="mb-12 grid gap-5 md:mb-16 md:grid-cols-[1fr_.7fr] md:items-end"><div><span className="editorial-label">OS CONSULTÓRIOS</span><h2 className="section-title mt-4 max-w-2xl">Dois ambientes desenhados para o seu <em className="italic text-[#B28A67]">ritmo de atendimento.</em></h2></div><p className="max-w-md text-sm leading-7 text-[#7A7069] md:justify-self-end">Locação flexível por hora ou por período. Espaços preparados para dentistas de todas as especialidades.</p></FadeIn>
      <div className="grid auto-rows-fr gap-6 md:grid-cols-2">{rooms.map((room, index) => <FadeIn key={room.name} delay={index * .1} className="h-full"><article className="flex h-full flex-col overflow-hidden border border-[#D0C7BE] bg-[#F7F5F2]">
        <AssetPlaceholder filename={room.media.file} imageClassName={room.media.imageClassName} label={room.name} alt={`Fotografia do ${room.name}`} className="aspect-[1.55/1]" />
        <div className="flex flex-1 flex-col p-6 md:p-9"><div className="flex items-start justify-between gap-4"><div><span className="text-[10px] tracking-[.2em] text-[#B28A67]">{room.number} / 02</span><h3 className="mt-2 text-3xl">{room.name}</h3></div><span className="mt-1 bg-[#E8E4DF] px-3 py-2 text-[8px] tracking-[.15em] text-[#514B46]">{room.badge}</span></div><p className="mt-5 max-w-xl text-sm leading-7 text-[#7A7069]">{room.description}</p><a href={whatsappUrl(room.message)} target="_blank" rel="noreferrer" aria-label={`Consultar valor — ${room.name}`} className="mt-auto inline-flex items-center gap-3 self-start border-b border-[#B28A67] pb-2 pt-7 text-[9px] uppercase tracking-[.15em] text-[#514B46] hover:text-[#B28A67]">Consultar valor <MoveUpRight size={14} /></a></div>
      </article></FadeIn>)}</div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#D0C7BE] pt-5 text-[10px] uppercase tracking-[.16em] text-[#7A7069]"><span>Locação flexível · Por hora ou por período</span><a href="#contact" className="inline-flex items-center gap-2 text-[#514B46] hover:text-[#B28A67]">Agendar visita <ArrowUpRight size={14} /></a></div>
    </div>
  </section>;
}
