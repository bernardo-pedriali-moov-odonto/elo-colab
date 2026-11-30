import { useEffect, useMemo, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, LockKeyhole, ParkingCircle } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { spaceMedia } from "@/config/media";
import { GalleryPhotoFrame as PhotoFrame, type GalleryPhoto as Photo } from "./GalleryPhotoFrame";

const atmosphere: Photo[] = [
  { ...spaceMedia.lockers, key: "lockers" },
  { ...spaceMedia.parking, key: "parking" },
];
const gallery: Photo[] = [
  { ...spaceMedia.lounge, key: "lounge" },
  { ...spaceMedia.amber, key: "amber" },
  { ...spaceMedia.bronze, key: "bronze" },
  { ...spaceMedia.lab, key: "lab" },
  { ...spaceMedia.sterilization, key: "sterilization" },
  { ...spaceMedia.meeting, key: "meeting", pending: true },
];
const allPhotos = [...atmosphere, ...gallery];

export function ClinicVideo() {
  const [loaded, setLoaded] = useState<Set<string>>(() => new Set());
  const [unavailable, setUnavailable] = useState<Set<string>>(() => new Set());
  const [active, setActive] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const fallbackFocusRef = useRef<HTMLElement>(null);
  const available = useMemo(
    () => allPhotos.filter((photo) => loaded.has(photo.key) && !unavailable.has(photo.key)),
    [loaded, unavailable],
  );
  const activePhoto = allPhotos.find((photo) => photo.key === active);

  const markLoaded = (key: string) => {
    setLoaded((previous) => new Set(previous).add(key));
    setUnavailable((previous) => {
      if (!previous.has(key)) return previous;
      const next = new Set(previous);
      next.delete(key);
      return next;
    });
  };
  const markUnavailable = (key: string) => {
    setLoaded((previous) => {
      if (!previous.has(key)) return previous;
      const next = new Set(previous);
      next.delete(key);
      return next;
    });
    setUnavailable((previous) => new Set(previous).add(key));
  };
  const moveImage = (direction: number) => {
    setActive((current) => {
      const currentIndex = available.findIndex((photo) => photo.key === current);
      if (!available.length || currentIndex < 0) return current;
      return available[(currentIndex + direction + available.length) % available.length].key;
    });
  };
  const closeModal = () => {
    setActive(null);
    window.requestAnimationFrame(() => {
      if (openerRef.current?.isConnected) openerRef.current.focus();
      else fallbackFocusRef.current?.focus();
    });
  };
  const openPhoto = (key: string, element: HTMLElement) => {
    openerRef.current = element;
    setActive(key);
  };

  useEffect(() => {
    if (active === null) return;
    if (!available.some((photo) => photo.key === active)) {
      if (available.length) setActive(available[0].key);
      else closeModal();
    }
  }, [active, available]);

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveImage(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveImage(-1);
      } else if (event.key === "Tab") {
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
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, available]);

  return (
    <>
      <section
        id="atmosfera"
        ref={fallbackFocusRef}
        tabIndex={-1}
        data-nav-theme="light"
        className="bg-[#E8E4DF] pt-24 md:pt-32"
      >
        <div className="section-shell">
          <FadeIn className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div>
              <span className="editorial-label">AMBIENTE REAL</span>
              <h2 className="section-title mt-4">
                Uma atmosfera que cuida{" "}
                <em className="italic text-[#B28A67]">de cada detalhe.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#7A7069]">
              Conforto prático para a rotina dos parceiros e uma chegada mais simples para quem
              confia seus cuidados à ELO.
            </p>
          </FadeIn>

          {/* Match image heights using their ratios (1800/1033 and 9/8).
              The 4px basis accounts for each card's two nested borders. */}
          <div className="flex flex-col gap-4 md:flex-row">
            <FadeIn className="min-w-0 md:flex-[1600_1_4px]">
              <div className="border border-[#D0C7BE] bg-[#F7F5F2]">
                <PhotoFrame
                  photo={atmosphere[0]}
                  naturalRatio
                  hideCaption
                  loaded={loaded.has(atmosphere[0].key)}
                  unavailable={unavailable.has(atmosphere[0].key)}
                  onLoad={() => markLoaded(atmosphere[0].key)}
                  onError={() => markUnavailable(atmosphere[0].key)}
                  onOpen={(element) => openPhoto(atmosphere[0].key, element)}
                />
                <div className="flex items-start gap-4 px-5 py-5 md:px-7 md:py-6">
                  <LockKeyhole size={19} strokeWidth={1.4} className="mt-1 shrink-0 text-[#B28A67]" />
                  <div>
                    <h3 className="text-xl">Lockers privativos</h3>
                    <p className="mt-2 max-w-xl text-xs leading-5 text-[#7A7069]">
                      Um diferencial incluído para o dentista parceiro: espaço individual para
                      organizar e guardar materiais e pertences com tranquilidade.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.08} className="min-w-0 md:flex-[1033_1_4px]">
              <div className="border border-[#D0C7BE] bg-[#F7F5F2]">
                <PhotoFrame
                  photo={atmosphere[1]}
                  crop
                  hideCaption
                  loaded={loaded.has(atmosphere[1].key)}
                  unavailable={unavailable.has(atmosphere[1].key)}
                  onLoad={() => markLoaded(atmosphere[1].key)}
                  onError={() => markUnavailable(atmosphere[1].key)}
                  onOpen={(element) => openPhoto(atmosphere[1].key, element)}
                />
                <div className="flex items-start gap-4 px-5 py-5 md:px-7 md:py-6">
                  <ParkingCircle size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-[#B28A67]" />
                  <div>
                    <h3 className="text-xl">Estacionamento para clientes ELO</h3>
                    <p className="mt-2 text-xs leading-5 text-[#7A7069]">
                      Vagas no local tornam a chegada mais conveniente para seus pacientes.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section id="gallery" data-nav-theme="light" className="bg-[#E8E4DF] pb-24 pt-20 md:pb-32 md:pt-24">
        <div className="section-shell">
          <FadeIn className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div>
              <span className="editorial-label">ESTRUTURA REAL</span>
              <h2 className="section-title mt-4">
                Espaços para uma rotina{" "}
                <em className="italic text-[#B28A67]">bem acompanhada.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#7A7069]">
              Consultórios, recepção e áreas de apoio em fotografias reais do ELO CoLab.
            </p>
          </FadeIn>
          <div className="grid auto-rows-[210px] grid-cols-2 gap-3 md:auto-rows-[245px] md:grid-cols-4">
            {gallery.map((photo, index) => (
              <FadeIn
                key={photo.key}
                delay={(index % 4) * 0.04}
                className={
                  index === 0
                    ? "col-span-2 row-span-2"
                    : index === 1 || index >= 4
                      ? "col-span-2"
                      : ""
                }
              >
                <PhotoFrame
                  photo={photo}
                  loaded={loaded.has(photo.key)}
                  unavailable={unavailable.has(photo.key)}
                  onLoad={() => markLoaded(photo.key)}
                  onError={() => markUnavailable(photo.key)}
                  onOpen={(element) => openPhoto(photo.key, element)}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {active !== null && activePhoto && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#514B46]/95 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagem ampliada: ${activePhoto.label}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={closeModal}
            aria-label="Fechar imagem ampliada"
            className="absolute right-5 top-5 rounded-full border border-[#D0C7BE]/60 p-3 text-[#F7F5F2] hover:bg-white/10 focus-ring"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            onClick={() => moveImage(-1)}
            aria-label="Imagem anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#D0C7BE]/50 p-3 text-[#F7F5F2] focus-ring md:left-8"
          >
            <ChevronLeft />
          </button>
          <figure className="flex max-h-[82vh] max-w-[80vw] flex-col items-center">
            <div className="max-h-[70vh] max-w-[80vw] overflow-hidden"><img
              src={`/images/${activePhoto.file}`}
              alt={activePhoto.label}
              onError={() => markUnavailable(activePhoto.key)}
              className={`block max-h-[70vh] max-w-[80vw] object-contain ${activePhoto.key === "lockers" || activePhoto.key === "parking" ? "" : activePhoto.lightboxClassName}`}
            /></div>
            <figcaption className="mt-4 max-w-2xl text-center">
              <span className="text-[10px] uppercase tracking-[.2em] text-[#F7F5F2]">
                {activePhoto.label} · {available.findIndex((photo) => photo.key === active) + 1} /{" "}
                {available.length}
              </span>
              {activePhoto.caption && (
                <span className="mt-2 block text-xs leading-5 text-[#F7F5F2]/75">
                  {activePhoto.caption}
                </span>
              )}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() => moveImage(1)}
            aria-label="Próxima imagem"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#D0C7BE]/50 p-3 text-[#F7F5F2] focus-ring md:right-8"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
