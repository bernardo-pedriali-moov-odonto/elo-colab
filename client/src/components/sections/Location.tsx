import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

export function Location() {
  return <section id="location" data-nav-theme="light" className="relative overflow-hidden border-t border-[#D0C7BE] bg-[#F7F5F2] py-24 md:py-32">
    <EloCircleWatermark
      tone="bronze"
      className="-bottom-32 -left-24 w-[380px] -rotate-[22deg] opacity-[0.075] sm:w-[480px] lg:-bottom-36 lg:-left-32 lg:w-[600px]"
    />
    <div className="section-shell relative z-10 grid items-center gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
      <FadeIn><span className="editorial-label">LOCALIZAÇÃO E CONTATO</span><h2 className="section-title mt-5 max-w-xl">Agende sua visita no <em className="italic text-[#B28A67]">Brooklin Paulista.</em></h2>
        <div className="mt-8 flex gap-4 border-t border-[#D0C7BE] pt-6"><MapPin size={19} strokeWidth={1.5} className="mt-1 shrink-0 text-[#B28A67]" /><div><p className="text-sm text-[#514B46]">{siteConfig.address}</p><p className="mt-2 text-xs leading-5 text-[#7A7069]">{siteConfig.streetAddress}</p>{siteConfig.mapsUrl && <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[.16em] text-[#514B46] transition-colors hover:text-[#B28A67] focus-ring">Abrir no Google Maps <ArrowUpRight size={13} /></a>}</div></div>
        <div className="mt-6 border-t border-[#D0C7BE] pt-6"><p className="text-[9px] uppercase tracking-[.18em] text-[#B28A67]">Atendimento humano</p><p className="mt-2 text-sm leading-6 text-[#7A7069]">Nossa equipe responde sobre agenda, visita e formatos de locação.</p><a href={whatsappUrl(siteConfig.whatsappMessages.contact)} target="_blank" rel="noreferrer" className="elo-cta mt-5 inline-flex items-center gap-3 bg-[#B28A67] px-5 py-4 text-[9px] uppercase tracking-[.15em] text-[#F7F5F2] transition hover:bg-[#9C7756]"><MessageCircle size={15} />Consultar valor</a><p className="mt-3 text-xs text-[#7A7069]">{siteConfig.whatsappDisplay}</p></div>
      </FadeIn>
      <FadeIn delay={.12} direction="left">{siteConfig.mapsEmbedUrl ? <iframe src={siteConfig.mapsEmbedUrl} title="Localização do ELO CoLab" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full border border-[#D0C7BE]" allowFullScreen /> : <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden border border-[#D0C7BE] bg-[#E8E4DF] p-8 md:min-h-[420px]">
        <div aria-hidden="true" className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(30deg, transparent 48%, #D0C7BE 49%, #D0C7BE 50%, transparent 51%),linear-gradient(120deg, transparent 48%, #D0C7BE 49%, #D0C7BE 50%, transparent 51%)", backgroundSize: "92px 92px" }} />
        <div className="relative max-w-xs border border-[#D0C7BE] bg-[#F7F5F2]/95 p-7 text-center shadow-sm"><MapPin size={22} strokeWidth={1.35} className="mx-auto text-[#B28A67]" /><p className="mt-4 text-[10px] uppercase tracking-[.2em] text-[#514B46]">ELO CoLab</p><p className="mt-2 text-sm text-[#7A7069]">Brooklin Paulista · Zona Sul</p><p className="mt-3 text-[10px] leading-5 text-[#7A7069]">Mapa exato indisponível enquanto o endereço completo não é confirmado.</p></div>
        <span className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[.15em] text-[#7A7069]">São Paulo · SP</span>
      </div>}</FadeIn>
    </div>
  </section>;
}
