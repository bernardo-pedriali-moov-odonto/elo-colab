import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

const links = [["O Espaço", "#specialist"], ["Consultórios", "#results"], ["Estrutura", "#experience"], ["Lab Digital", "#treatments"], ["Vantagens", "#testimonials"], ["Localização", "#location"]];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow] duration-300 ${scrolled ? "border-[#D0C7BE] bg-[#F7F5F2]/95 shadow-[0_6px_24px_rgba(81,75,70,.07)] backdrop-blur-md" : "border-transparent bg-[#F7F5F2]/85 backdrop-blur-sm"}`}>
    <nav aria-label="Navegação principal" className="section-shell flex h-[76px] items-center justify-between gap-6">
      <a href="#hero" aria-label="ELO CoLab, início" className="focus-ring"><BrandLogo variant="horizontal" /></a>
      <div className="hidden items-center gap-5 xl:flex">{links.map(([label, href]) => <a key={href} href={href} className="shine-link whitespace-nowrap text-[10px] tracking-[.08em] text-[#514B46] hover:text-[#B28A67]">{label}</a>)}</div>
      <div className="hidden items-center gap-2 lg:flex">
        <a href={whatsappUrl(siteConfig.whatsappMessages.hero)} target="_blank" rel="noreferrer" className="rounded-sm bg-[#B28A67] px-4 py-3 text-[9px] uppercase tracking-[.12em] text-[#F7F5F2] transition hover:bg-[#9C7756]">Consultar disponibilidade</a>
        <a href="#contact" className="rounded-sm border border-[#514B46]/50 px-4 py-[11px] text-[9px] uppercase tracking-[.12em] text-[#514B46] transition hover:bg-[#514B46] hover:text-[#F7F5F2]">Agendar visita</a>
      </div>
      <button type="button" className="focus-ring rounded-sm p-2 text-[#514B46] lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </nav>
    <div id="mobile-nav" className={`overflow-hidden border-t border-[#D0C7BE] bg-[#F7F5F2] transition-[max-height,opacity] duration-300 lg:hidden ${open ? "max-h-[480px] opacity-100" : "max-h-0 border-transparent opacity-0"}`}>
      <div className="section-shell pb-5 pt-2">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-[#D0C7BE]/70 py-3 text-sm text-[#514B46]">{label}</a>)}<a href="#contact" onClick={() => setOpen(false)} className="mt-4 block bg-[#514B46] p-3 text-center text-[10px] uppercase tracking-[.14em] text-[#F7F5F2]">Agendar visita</a><a href={whatsappUrl(siteConfig.whatsappMessages.hero)} target="_blank" rel="noreferrer" className="mt-3 block text-center text-[10px] uppercase tracking-[.12em] text-[#B28A67]">Consultar disponibilidade pelo WhatsApp</a></div>
    </div>
  </header>;
}
