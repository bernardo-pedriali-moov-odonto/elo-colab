import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { spaceMedia } from "@/config/media";

type RoomPhoto = {
  key: string;
  file: string;
  label: string;
  room: "Consultório Âmbar" | "Consultório Bronze";
  alt: string;
  pending?: boolean;
  imageClassName?: string;
  layout: string;
};

const photos: RoomPhoto[] = [
  {
    key: "ambar-principal",
    file: spaceMedia.amber.file,
    label: spaceMedia.amber.label,
    room: "Consultório Âmbar",
    alt: "Consultório Âmbar, ambiente amplo com mesa de atendimento",
    imageClassName: spaceMedia.amber.imageClassName,
    layout: "md:col-span-7 md:row-span-2",
  },
  {
    key: "ambar-2",
    file: "consultorio-ambar-2.jpg",
    label: "Ângulo complementar — Consultório Âmbar",
    room: "Consultório Âmbar",
    alt: "",
    pending: true,
    layout: "md:col-span-5",
  },
  {
    key: "bronze-principal",
    file: spaceMedia.bronze.file,
    label: spaceMedia.bronze.label,
    room: "Consultório Bronze",
    alt: "Consultório Bronze, ambiente compacto e ergonômico",
    imageClassName: spaceMedia.bronze.imageClassName,
    layout: "md:col-span-5",
  },
  {
    key: "ambar-3",
    file: "consultorio-ambar-3.jpg",
    label: "Detalhe / bancada e mesa — Consultório Âmbar",
    room: "Consultório Âmbar",
    alt: "",
    pending: true,
    layout: "md:col-span-3",
  },
  {
    key: "bronze-2",
    file: "consultorio-bronze-2.jpg",
    label: "Ângulo complementar — Consultório Bronze",
    room: "Consultório Bronze",
    alt: "",
    pending: true,
    layout: "md:col-span-4",
  },
  {
    key: "bronze-3",
    file: "consultorio-bronze-3.jpg",
    label: "Detalhe ergonômico — Consultório Bronze",
    room: "Consultório Bronze",
    alt: "",
    pending: true,
    layout: "md:col-span-5",
  },
];

export function BeforeAfter() {
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [unavailable, setUnavailable] = useState<Record<string, boolean>>({});
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const availablePhotos = useMemo(() => photos.filter((photo) => loaded[photo.key] && !unavailable[photo.key]), [loaded, unavailable]);
  const activeIndex = availablePhotos.findIndex((photo) => photo.key === activeKey);
  const activePhoto = activeIndex >= 0 ? availablePhotos[activeIndex] : null;

  const closeLightbox = () => {
    setActiveKey(null);
    window.requestAnimationFrame(() => {
      if (triggerRef.current?.isConnected) triggerRef.current.focus();
    });
  };
  const moveLightbox = (direction: -1 | 1) => {
    if (activeIndex < 0 || availablePhotos.length < 2) return;
    const next = (activeIndex + direction + availablePhotos.length) % availablePhotos.length;
    setActiveKey(availablePhotos[next].key);
  };

  useEffect(() => {
    if (!activePhoto) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveLightbox(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveLightbox(1);
      }
      if (event.key === "Tab") {
        const controls = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])") ?? [],
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhoto]);

  const markLoaded = (key: string) => {
    setLoaded((state) => ({ ...state, [key]: true }));
    setUnavailable((state) => ({ ...state, [key]: false }));
  };
  const markUnavailable = (key: string) => {
    setUnavailable((state) => ({ ...state, [key]: true }));
    setLoaded((state) => ({ ...state, [key]: false }));
    setActiveKey((current) => current === key ? null : current);
  };

  return (
    <section id="results" data-nav-theme="light" className="bg-[#F7F5F2] py-20 md:py-28">
      <div className="section-shell">
        <FadeIn className="mb-10 grid gap-5 md:mb-12 md:grid-cols-[1fr_.72fr] md:items-end">
          <div>
            <span className="editorial-label">OS CONSULTÓRIOS</span>
            <h2 className="section-title mt-4 max-w-3xl">Dois ambientes desenhados para o seu <em className="italic text-[#B28A67]">ritmo de atendimento.</em></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#7A7069] md:justify-self-end">Locação flexível por hora ou por período. Espaços preparados para dentistas de todas as especialidades.</p>
        </FadeIn>

        <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[190px] md:grid-cols-12 md:gap-4">
          {photos.map((photo) => {
            const isLoaded = loaded[photo.key] && !unavailable[photo.key];
            return (
              <figure key={photo.key} data-room={photo.room} data-pending={photo.pending ? "true" : "false"} className={`mosaic-tile group relative min-h-[220px] overflow-hidden border border-[#D0C7BE] ${photo.layout} ${photo.pending ? "image-placeholder" : "bg-[#E8E4DF]"}`}>
                {!photo.pending && !unavailable[photo.key] && (
                  <img
                    src={`/images/${photo.file}`}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => markLoaded(photo.key)}
                    onError={() => markUnavailable(photo.key)}
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none ${photo.imageClassName ?? "object-center"} ${isLoaded ? "opacity-100" : "opacity-0"}`}
                  />
                )}
                {(!isLoaded || photo.pending) && (
                  <div className={`absolute inset-0 flex flex-col items-center justify-center px-5 py-6 text-center ${photo.pending ? "" : "image-placeholder"}`}>
                    <span className="mb-3 h-px w-9 bg-[#B28A67]" />
                    <span className="text-[10px] uppercase leading-5 tracking-[.16em] text-[#514B46]">{photo.label}</span>
                    {photo.pending && <span className="mt-2 font-mono text-[9px] text-[#7A7069]">Imagem editorial pendente</span>}
                    {!photo.pending && unavailable[photo.key] && <span className="mt-2 text-[10px] text-[#7A7069]">Imagem do espaço em preparação</span>}
                  </div>
                )}
                {isLoaded && (
                  <button
                    type="button"
                    className="focus-ring absolute inset-0 z-[1] block h-full w-full cursor-zoom-in"
                    aria-label={`Ampliar imagem: ${photo.label} — ${photo.room}`}
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setActiveKey(photo.key);
                    }}
                  />
                )}
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-[#514B46]/90 via-[#514B46]/40 to-transparent px-4 pb-4 pt-12">
                  <span className="block text-[9px] uppercase tracking-[.16em] text-[#F7F5F2]">{photo.room}</span>
                  {!photo.pending && photo.label !== photo.room && (
                    <span className="mt-1 block text-[10px] leading-4 text-[#F7F5F2]/85">{photo.label}</span>
                  )}
                  {isLoaded && <span className="sr-only">Ative para ampliar a fotografia.</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <article data-room-copy="amber" className="flex flex-col border-t border-[#B28A67] bg-[#F1EEE9] p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-light tracking-[-.04em] text-[#514B46]">Consultório Âmbar</h3>
              <span className="text-[9px] uppercase tracking-[.17em] text-[#B28A67]">01 / Amplo · com mesa</span>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#7A7069]">Espaço amplo equipado com mesa de atendimento — ideal para consultas completas, apresentações de casos, planejamentos detalhados e atendimentos que exigem maior amplitude.</p>
            <a href={whatsappUrl(siteConfig.whatsappMessages.amber)} target="_blank" rel="noreferrer" className="elo-cta mt-6 inline-flex w-fit items-center gap-3 border-b border-[#B28A67] pb-2 text-[10px] uppercase tracking-[.15em] text-[#514B46] hover:text-[#B28A67] focus-ring">Consultar valor <ArrowUpRight size={14} /></a>
          </article>
          <article data-room-copy="bronze" className="flex flex-col border-t border-[#B28A67] bg-[#F1EEE9] p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-light tracking-[-.04em] text-[#514B46]">Consultório Bronze</h3>
              <span className="text-[9px] uppercase tracking-[.17em] text-[#B28A67]">02 / Compacto · sem mesa</span>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#7A7069]">Ambiente compacto, ergonômico e sem mesa — pensado para agilidade e foco clínico, com acesso garantido à <strong className="font-medium text-[#514B46]">sala de reunião no andar térreo</strong> para receber e conversar com pacientes com privacidade.</p>
            <a href={whatsappUrl(siteConfig.whatsappMessages.bronze)} target="_blank" rel="noreferrer" className="elo-cta mt-6 inline-flex w-fit items-center gap-3 border-b border-[#B28A67] pb-2 text-[10px] uppercase tracking-[.15em] text-[#514B46] hover:text-[#B28A67] focus-ring">Consultar valor <ArrowUpRight size={14} /></a>
          </article>
        </div>

        <section aria-labelledby="procedure-title" className="mt-14 border border-[#D0C7BE] bg-[#EEEAE4]">
          <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[.72fr_1.28fr]">
            <header>
              <span className="editorial-label">ESTRUTURA CLÍNICA</span>
              <h3 id="procedure-title" className="mt-4 max-w-xl text-3xl font-light leading-tight tracking-[-.04em] text-[#514B46] md:text-4xl">{siteConfig.procedurePanel.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#7A7069]">{siteConfig.procedurePanel.subtitle}</p>
              <p className="mt-6 border-l border-[#B28A67] pl-4 text-sm leading-7 text-[#514B46]">{siteConfig.procedurePanel.intro}</p>
            </header>
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {siteConfig.procedurePanel.categories.map((category, index) => (
                <article key={category.name} data-procedure className="border-t border-[#D0C7BE] pt-4">
                  <span className="font-mono text-[10px] text-[#B28A67]">0{index + 1}</span>
                  <h4 className="mt-2 text-base font-medium leading-6 tracking-[-.02em] text-[#514B46]">{category.name}</h4>
                  <p className="mt-2 text-xs leading-6 text-[#7A7069]">{category.copy}</p>
                </article>
              ))}
            </div>
          </div>
          <footer className="flex flex-col gap-5 border-t border-[#D0C7BE] bg-[#E8E4DF] px-6 py-6 md:flex-row md:items-center md:justify-between md:px-10">
            <p className="max-w-3xl text-sm leading-6 text-[#514B46]">{siteConfig.procedurePanel.footer}</p>
            <a href={whatsappUrl(siteConfig.whatsappMessages.hero)} target="_blank" rel="noreferrer" className="elo-cta inline-flex shrink-0 items-center justify-center gap-3 self-start bg-[#B28A67] px-5 py-4 text-[10px] uppercase tracking-[.14em] text-[#F7F5F2] hover:bg-[#9C7756] focus-ring md:self-auto">Consultar valor <ArrowUpRight size={14} /></a>
          </footer>
        </section>

        <div className="mt-8 flex items-center justify-between border-t border-[#D0C7BE] pt-5 text-[10px] uppercase tracking-[.16em] text-[#7A7069]">
          <span>Locação flexível · Por hora ou por período</span>
          <a href="#contact" className="inline-flex items-center gap-2 text-[#514B46] hover:text-[#B28A67]">Agendar visita <ArrowUpRight size={14} /></a>
        </div>
      </div>

      {activePhoto && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#282522]/95 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografia ampliada: ${activePhoto.label} — ${activePhoto.room}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <button ref={closeRef} type="button" onClick={closeLightbox} className="focus-ring absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-[#D0C7BE]/50 text-[#F7F5F2] hover:bg-[#F7F5F2]/10" aria-label="Fechar fotografia ampliada"><X size={21} /></button>
          {availablePhotos.length > 1 && (
            <>
              <button type="button" onClick={() => moveLightbox(-1)} className="focus-ring absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#D0C7BE]/50 text-[#F7F5F2] hover:bg-[#F7F5F2]/10 md:left-8" aria-label="Fotografia anterior"><ArrowLeft size={19} /></button>
              <button type="button" onClick={() => moveLightbox(1)} className="focus-ring absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#D0C7BE]/50 text-[#F7F5F2] hover:bg-[#F7F5F2]/10 md:right-8" aria-label="Próxima fotografia"><ArrowRight size={19} /></button>
            </>
          )}
          <figure className="flex max-h-full max-w-[min(1100px,90vw)] flex-col items-center">
            <img src={`/images/${activePhoto.file}`} alt={activePhoto.alt} onError={() => markUnavailable(activePhoto.key)} className={`max-h-[78vh] max-w-full object-contain ${activePhoto.imageClassName ?? ""}`} />
            <figcaption className="mt-4 text-center text-xs leading-5 text-[#F7F5F2]">
              <span className="block uppercase tracking-[.15em]">{activePhoto.room}</span>
              <span className="mt-1 block text-[#D0C7BE]">{activePhoto.label}</span>
              <span className="mt-1 block text-[10px] text-[#D0C7BE]/70">{activeIndex + 1} / {availablePhotos.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
