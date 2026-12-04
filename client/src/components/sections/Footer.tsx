import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { EloCircleWatermark } from "@/components/EloCircleWatermark";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

const footerLinks = [["O Espaço", "#specialist"], ["Consultórios", "#results"], ["Estrutura", "#experience"], ["Lab Digital", "#treatments"], ["Vantagens", "#testimonials"], ["Localização", "#location"], ["Agendar visita", "#contact"]];
export function Footer() {
  return <footer data-nav-theme="dark" className="relative overflow-hidden bg-[#514B46] pb-7 pt-16 text-[#E8E4DF] md:pt-20">
    <EloCircleWatermark
      tone="light"
      className="-bottom-28 -right-20 w-[340px] rotate-[16deg] opacity-[0.055] sm:w-[420px] lg:-bottom-32 lg:-right-24 lg:w-[460px]"
    />
    <div className="section-shell relative z-10"><div className="grid gap-10 border-b border-[#7A7069]/50 pb-12 md:grid-cols-[1.1fr_.8fr_1fr] md:gap-16">
    <div><a href="#hero" aria-label="ELO CoLab, início"><BrandLogo variant="negative" /></a><p className="mt-6 max-w-xs text-sm leading-6 text-[#D0C7BE]">Ciência · Equilíbrio · Conexão.<br />Um espaço de trabalho para cuidar com precisão.</p></div>
    <div><h2 className="text-[10px] uppercase tracking-[.2em] text-[#B28A67]">Navegue</h2><nav aria-label="Links do rodapé" className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-xs text-[#D0C7BE]">{footerLinks.map(([label, href]) => <a key={href} href={href} className="hover:text-[#F7F5F2]">{label}</a>)}</nav></div>
    <div><h2 className="text-[10px] uppercase tracking-[.2em] text-[#B28A67]">Brooklin Paulista</h2><p className="mt-5 flex gap-3 text-xs leading-6 text-[#D0C7BE]"><MapPin className="mt-1 shrink-0 text-[#B28A67]" size={16} />{siteConfig.address}</p><p className="mt-2 pl-7 text-[10px] leading-5 text-[#D0C7BE]">{siteConfig.streetAddress}</p><p className="mt-2 pl-7 text-[10px] text-[#D0C7BE]">{siteConfig.hours}</p><a href={whatsappUrl(siteConfig.whatsappMessages.general)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-3 text-xs text-[#D0C7BE] hover:text-[#F7F5F2]"><MessageCircle size={15} className="text-[#B28A67]" />{siteConfig.whatsappDisplay}</a><a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da clínica ELO CoLab: @clinicaelo.colab" className="mt-3 flex w-fit items-center gap-3 text-xs text-[#D0C7BE] transition-colors hover:text-[#F7F5F2] focus-ring"><Instagram size={15} strokeWidth={1.5} className="text-[#B28A67]" />@clinicaelo.colab</a></div>
  </div><div className="flex flex-col justify-between gap-2 pt-6 text-[10px] text-[#D0C7BE] sm:flex-row"><p>© {new Date().getFullYear()} ELO Odontologia · ELO CoLab</p><p>Brooklin Paulista · São Paulo, SP</p></div></div></footer>;
}
