import type { spaceMedia } from "@/config/media";
import { assetUrl } from "@/lib/assets";

export type GalleryPhoto = (typeof spaceMedia)[keyof typeof spaceMedia] & {
  key: string;
  pending?: boolean;
};

type GalleryPhotoFrameProps = {
  photo: GalleryPhoto;
  naturalRatio?: boolean;
  contain?: boolean;
  hideCaption?: boolean;
  crop?: boolean;
  loaded: boolean;
  unavailable: boolean;
  onLoad: () => void;
  onError: () => void;
  onOpen: (element: HTMLElement) => void;
};

export function GalleryPhotoFrame({
  photo, naturalRatio = false, contain = false, hideCaption = false, crop = false, loaded, unavailable, onLoad, onError, onOpen,
}: GalleryPhotoFrameProps) {
  return (
    <figure className={`relative ${naturalRatio ? "border border-[#D0C7BE] bg-[#F7F5F2]" : crop ? "aspect-[9/8] w-full shrink-0 overflow-hidden border-b border-[#D0C7BE]" : contain ? "aspect-[9/8] w-full shrink-0 overflow-hidden border-b border-[#D0C7BE]" : "h-full min-h-0 overflow-hidden border border-[#D0C7BE]"}`}>
      {!unavailable && !loaded && (
        <img
          src={assetUrl(`images/${photo.file}`)}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          onLoad={onLoad}
          onError={onError}
          className={`pointer-events-none absolute inset-0 opacity-0 ${naturalRatio ? "h-px w-px" : "h-full w-full"}`}
        />
      )}
      {loaded && !unavailable ? (
        <button
          type="button"
          className={`group cursor-zoom-in text-left focus-ring ${naturalRatio ? "relative block w-full" : "absolute inset-0 block h-full w-full overflow-hidden"}`}
          aria-label={`Ampliar imagem: ${photo.label}`}
          onClick={(event) => onOpen(event.currentTarget)}
        >
          <img
            src={assetUrl(`images/${photo.file}`)}
            alt={photo.label}
            loading="lazy"
            decoding="async"
            onError={onError}
            className={contain
              ? "block h-full w-full object-contain"
              : naturalRatio
              ? "block h-auto w-full object-contain"
              : crop
                ? `block h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none ${photo.imageClassName} ${photo.hoverClassName}`
              : `block h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none ${photo.imageClassName} ${photo.hoverClassName}`}
          />
          {!hideCaption && <figcaption className={naturalRatio
            ? "border-t border-[#D0C7BE] px-4 py-4 text-[#514B46] md:px-6"
            : "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#514B46]/80 to-transparent px-4 pb-4 pt-12 text-[#F7F5F2]"}>
            <span className="block text-[9px] uppercase tracking-[.18em]">{photo.label}</span>
            <span className={`mt-1 block max-w-md text-[10px] leading-4 ${naturalRatio ? "text-[#7A7069]" : "text-[#F7F5F2]/85"}`}>
              {photo.caption}
            </span>
          </figcaption>}
        </button>
      ) : (
        <div className={`image-placeholder flex flex-col items-center justify-center p-5 text-center ${naturalRatio ? "relative min-h-[240px]" : "absolute inset-0"}`}>
          <span className="mb-3 h-px w-8 bg-[#B28A67]" />
          <span className="text-[10px] uppercase tracking-[.17em] text-[#514B46]">{photo.label}</span>
          <span className="mt-2 max-w-[250px] text-xs leading-5 text-[#7A7069]">
            {photo.pending
              ? "Fotografia da sala de reunião — aguardando envio"
              : unavailable ? "Fotografia do espaço em preparação" : "Carregando fotografia"}
          </span>
          {!hideCaption && <p className="mt-3 max-w-sm text-[11px] leading-5 text-[#7A7069]">{photo.caption}</p>}
        </div>
      )}
    </figure>
  );
}
