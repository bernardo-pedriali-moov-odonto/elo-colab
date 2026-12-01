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
  return <header className={`fixed inset-x-0 top-0 z-50 border-b bg-[#514B46] transition-[border-color,box-shadow] duration-300 ${scrolled ? "border-[#D0C7BE]/20 shadow-[0_6px_24px_rgba(81,75,70,.18)]" : "border-[#D0C7BE]/10"}`}>
    <nav aria-label="Navegação principal" className="section-shell flex h-[calc(var(--elo-header-height)-1px)] items-center justify-between gap-6">
      <a href="#hero" aria-label="ELO CoLab, início" className="focus-ring"><BrandLogo variant="horizontal" /></a>
      <div className="hidden items-center gap-5 xl:flex">{links.map(([label, href]) => <a key={href} href={href} className="shine-link whitespace-nowrap text-[10px] tracking-[.08em] text-[#F7F5F2] hover:text-[#D0C7BE]">{label}</a>)}</div>
      <div className="hidden items-center gap-2 lg:flex">
        <a href={whatsappUrl(siteConfig.whatsappMessages.hero)} target="_blank" rel="noreferrer" className="elo-cta rounded-sm bg-[#B28A67] px-4 py-3 text-[9px] uppercase tracking-[.12em] text-[#F7F5F2] transition hover:bg-[#9C7756]">Consultar disponibilidade</a>
        <a href="#contact" className="elo-cta rounded-sm border border-[#D0C7BE]/60 px-4 py-[11px] text-[9px] uppercase tracking-[.12em] text-[#F7F5F2] transition hover:bg-[#F7F5F2] hover:text-[#514B46]">Agendar visita</a>
      </div>
      <button type="button" className="focus-ring rounded-sm p-2 text-[#F7F5F2] lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </nav>
    <div id="mobile-nav" className={`overflow-hidden border-t border-[#D0C7BE]/20 bg-[#514B46] transition-[max-height,opacity] duration-300 lg:hidden ${open ? "max-h-[480px] opacity-100" : "max-h-0 border-t-0 opacity-0"}`}>
      <div className="section-shell pb-5 pt-2">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-[#D0C7BE]/20 py-3 text-sm text-[#F7F5F2]">{label}</a>)}<a href="#contact" onClick={() => setOpen(false)} className="elo-cta mt-4 block bg-[#B28A67] p-3 text-center text-[10px] uppercase tracking-[.14em] text-[#F7F5F2]">Agendar visita</a><a href={whatsappUrl(siteConfig.whatsappMessages.hero)} target="_blank" rel="noreferrer" className="elo-cta mt-3 block text-center text-[10px] uppercase tracking-[.12em] text-[#D0C7BE]">Consultar disponibilidade pelo WhatsApp</a></div>
    </div>
  </header>;
}
