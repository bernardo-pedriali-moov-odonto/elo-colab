import type { spaceMedia } from "@/config/media";

export type GalleryPhoto = (typeof spaceMedia)[keyof typeof spaceMedia] & {
  key: string;
  pending?: boolean;
};

type GalleryPhotoFrameProps = {
  photo: GalleryPhoto;
  loaded: boolean;
  unavailable: boolean;
  onLoad: () => void;
  onError: () => void;
  onOpen: (element: HTMLElement) => void;
};

export function GalleryPhotoFrame({
  photo, loaded, unavailable, onLoad, onError, onOpen,
}: GalleryPhotoFrameProps) {
  return (
    <figure className="relative h-full min-h-0 overflow-hidden border border-[#D0C7BE]">
      {!unavailable && !loaded && (
        <img
          src={`/images/${photo.file}`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          onLoad={onLoad}
          onError={onError}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        />
      )}
      {loaded && !unavailable ? (
        <button
          type="button"
          className="group absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden text-left focus-ring"
          aria-label={`Ampliar imagem: ${photo.label}`}
          onClick={(event) => onOpen(event.currentTarget)}
        >
          <img
            src={`/images/${photo.file}`}
            alt={photo.label}
            loading="lazy"
            decoding="async"
            onError={onError}
            className={`h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none ${photo.imageClassName} ${photo.hoverClassName}`}
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#514B46]/80 to-transparent px-4 pb-4 pt-12 text-[#F7F5F2]">
            <span className="block text-[9px] uppercase tracking-[.18em]">{photo.label}</span>
            <span className="mt-1 block max-w-md text-[10px] leading-4 text-[#F7F5F2]/85">
              {photo.caption}
            </span>
          </figcaption>
        </button>
      ) : (
        <div className="image-placeholder absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
          <span className="mb-3 h-px w-8 bg-[#B28A67]" />
          <span className="text-[10px] uppercase tracking-[.17em] text-[#514B46]">{photo.label}</span>
          <span className="mt-2 max-w-[250px] text-xs leading-5 text-[#7A7069]">
            {photo.pending
              ? "Fotografia da sala de reunião — aguardando envio"
              : unavailable ? "Fotografia do espaço em preparação" : "Carregando fotografia"}
          </span>
          <p className="mt-3 max-w-sm text-[11px] leading-5 text-[#7A7069]">{photo.caption}</p>
        </div>
      )}
    </figure>
  );
}
