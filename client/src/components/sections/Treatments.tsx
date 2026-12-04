import { ArrowUpRight, ScanLine, Cuboid, Timer } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

export function Treatments() {
  return <section id="treatments" data-nav-theme="dark" className="relative overflow-hidden bg-[#514B46] py-24 text-[#F7F5F2] md:py-32">
    <div className="section-shell relative z-10">
      <FadeIn className="grid gap-8 md:grid-cols-[1fr_.7fr] md:items-end"><div><span className="text-[10px] uppercase tracking-[.23em] text-[#B28A67]">DIFERENCIAL DA ESTRUTURA</span><h2 className="mt-5 max-w-3xl text-4xl leading-[1.04] text-[#F7F5F2] md:text-6xl">Da cadeira ao laboratório,<br /><em className="text-[#D0C7BE]">no mesmo endereço.</em></h2></div><p className="max-w-md text-sm leading-7 text-[#E8E4DF]">Fluxo digital integrado dentro da clínica para elevar a previsibilidade clínica e encurtar prazos de entrega.</p></FadeIn>
      <div className="mt-12 grid gap-px border border-[#7A7069]/50 bg-[#7A7069]/50 md:grid-cols-2">
        <FadeIn><article className="h-full bg-[#514B46] p-7 md:p-10"><ScanLine size={24} strokeWidth={1.35} className="text-[#B28A67]" /><h3 className="mt-6 text-3xl text-[#F7F5F2]">Escaneamento Intraoral</h3><p className="mt-3 max-w-sm text-sm leading-6 text-[#D0C7BE]">Escaneamento orientado pelo objetivo clínico do caso.</p></article></FadeIn>
        <FadeIn delay={.1}><article className="h-full bg-[#514B46] p-7 md:p-10"><Cuboid size={24} strokeWidth={1.35} className="text-[#B28A67]" /><h3 className="mt-6 text-3xl text-[#F7F5F2]">Impressão 3D de alta precisão</h3><p className="mt-3 max-w-sm text-sm leading-6 text-[#D0C7BE]">Modelos, placas de bruxismo, inlays, onlays e coroas.</p></article></FadeIn>
      </div>
      <FadeIn delay={.15}><div className="mt-5 flex flex-col gap-5 border-l-2 border-[#B28A67] bg-[#5A544E] p-6 md:flex-row md:items-center md:justify-between md:p-8"><div className="flex gap-4"><Timer className="mt-1 shrink-0 text-[#B28A67]" size={20} strokeWidth={1.5} /><div><h3 className="font-medium text-[#F7F5F2]">Agilidade no mesmo período</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-[#E8E4DF]">Em casos compatíveis, escaneamento e entrega podem acontecer no mesmo período, mediante agendamento prévio.</p></div></div><a href={whatsappUrl(siteConfig.whatsappMessages.digitalLab)} target="_blank" rel="noreferrer" className="elo-cta inline-flex shrink-0 items-center justify-center gap-3 bg-[#B28A67] px-5 py-4 text-[9px] uppercase tracking-[.14em] text-[#F7F5F2] transition hover:bg-[#9C7756]">Consultar fluxo digital <ArrowUpRight size={14} /></a></div></FadeIn>
      <p className="mt-5 text-[10px] text-[#D0C7BE]">Serviços laboratoriais contratados à parte.</p>
    </div>
    <EloCircleWatermark
      tone="light"
      className="-right-24 -top-24 w-[400px] rotate-[22deg] opacity-[0.06] sm:w-[520px] lg:-right-28 lg:-top-28 lg:w-[640px]"
    />
  </section>;
}
