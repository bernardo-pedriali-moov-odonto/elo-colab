import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const gallery = [
  { file: "recepcao.jpg", label: "Recepção" },
  { file: "sala-ambar.jpg", label: "Consultório Âmbar" },
  { file: "sala-bronze.jpg", label: "Consultório Bronze" },
  { file: "lab-digital.jpg", label: "Laboratório Digital" },
  { file: "galeria-01.jpg", label: "Detalhes arquitetônicos" },
  { file: "galeria-02.jpg", label: "Ambiente" },
  { file: "galeria-03.jpg", label: "Detalhes do espaço" },
  { file: "hero-clinica.jpg", label: "Entrada e recepção" },
];

export function ClinicVideo() {
  const [loaded, setLoaded] = useState<boolean[]>(Array(gallery.length).fill(false));
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const available = gallery.map((_, index) => index).filter((index) => loaded[index]);
  const moveImage = (direction: number) => {
    setActive((current) => {
      if (current === null || !available.length) return null;
      return available[(available.indexOf(current) + direction + available.length) % available.length];
    });
  };
  const closeModal = () => {
    setActive(null);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  };
  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowRight") moveImage(1);
      if (event.key === "ArrowLeft") moveImage(-1);
      if (event.key === "Tab") {
        const controls = Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"] button'));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, loaded]);
  return <section id="gallery" data-nav-theme="light" className="bg-[#E8E4DF] py-24 md:py-32">
    <div className="section-shell">
      <FadeIn className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end"><div><span className="editorial-label">AMBIENTE REAL</span><h2 className="section-title mt-4">Conheça a atmosfera<br />do <em className="italic text-[#B28A67]">ELO CoLab.</em></h2></div><p className="max-w-sm text-sm leading-7 text-[#7A7069]">Conheça nossos consultórios, a recepção e o laboratório digital em fotografias reais do ELO CoLab.</p></FadeIn>
      <div className="grid auto-rows-[190px] grid-cols-2 gap-3 md:auto-rows-[245px] md:grid-cols-4">
        {gallery.map((image, index) => <FadeIn key={image.file} delay={(index % 4) * .04} className={index === 0 || index === 5 ? "col-span-2 row-span-2" : ""}><figure className="relative h-full min-h-0 overflow-hidden border border-[#D0C7BE]">
          {loaded[index] ? <button type="button" className="group absolute inset-0 block h-full w-full cursor-zoom-in text-left focus-ring" aria-label={`Ampliar imagem: ${image.label}`} onClick={(event) => { openerRef.current = event.currentTarget; setActive(index); }}><img src={`/images/${image.file}`} alt={image.label} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#514B46]/75 to-transparent px-4 pb-4 pt-12 text-[9px] uppercase tracking-[.18em] text-[#F7F5F2]">{image.label}</figcaption></button> : <div className="image-placeholder absolute inset-0 flex flex-col items-center justify-center p-4 text-center"><span className="mb-3 h-px w-8 bg-[#B28A67]" /><span className="text-[10px] uppercase tracking-[.17em] text-[#514B46]">{image.label}</span><span className="mt-2 font-mono text-[9px] text-[#7A7069]">/images/{image.file}</span><span className="mt-2 text-[9px] text-[#7A7069]">Aguardando fotografia real</span><img src={`/images/${image.file}`} alt="" aria-hidden="true" onLoad={() => setLoaded((prev) => prev.map((v, i) => i === index ? true : v))} onError={() => undefined} className="pointer-events-none absolute inset-0 -z-10 h-1 w-1 opacity-0" /></div>}
        </figure></FadeIn>)}
      </div>
    </div>
    {active !== null && <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#514B46]/95 p-4 md:p-10" role="dialog" aria-modal="true" aria-label={`Imagem ampliada: ${gallery[active].label}`} onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
      <button ref={closeRef} type="button" onClick={closeModal} aria-label="Fechar imagem ampliada" className="absolute right-5 top-5 rounded-full border border-[#D0C7BE]/60 p-3 text-[#F7F5F2] hover:bg-white/10 focus-ring"><X size={20} /></button>
      <button type="button" onClick={() => moveImage(-1)} aria-label="Imagem anterior" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#D0C7BE]/50 p-3 text-[#F7F5F2] focus-ring md:left-8"><ChevronLeft /></button>
      <img src={`/images/${gallery[active].file}`} alt={gallery[active].label} className="max-h-[82vh] max-w-[86vw] object-contain" />
      <p className="absolute bottom-5 text-[10px] uppercase tracking-[.2em] text-[#F7F5F2]">{gallery[active].label} · {available.indexOf(active) + 1} / {available.length}</p>
      <button type="button" onClick={() => moveImage(1)} aria-label="Próxima imagem" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#D0C7BE]/50 p-3 text-[#F7F5F2] focus-ring md:right-8"><ChevronRight /></button>
    </div>}
  </section>;
}
