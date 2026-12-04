import { useState } from "react";
import { assetUrl } from "@/lib/assets";

type AssetPlaceholderProps = {
  filename: string;
  label: string;
  className?: string;
  imageClassName?: string;
  alt?: string;
  priority?: boolean;
  onClick?: () => void;
};

export function AssetPlaceholder({ filename, label, className = "", imageClassName = "object-center", alt, onClick, priority = false }: AssetPlaceholderProps) {
  const [missing, setMissing] = useState(false);
  const src = assetUrl(`images/${filename}`);
  return (
    <div className={`relative overflow-hidden image-placeholder ${className}`}>
      {!missing && (
        <img
          src={src}
          alt={alt || label}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onError={() => setMissing(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imageClassName} ${onClick ? "cursor-zoom-in" : ""}`}
          onClick={onClick}
        />
      )}
      {missing && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <span className="mb-3 h-px w-9 bg-[#B28A67]" />
          <span className="text-xs uppercase tracking-[0.2em] text-[#514B46]">{label}</span>
          <span className="mt-2 font-mono text-[10px] text-[#7A7069]">{src}</span>
          <span className="mt-3 text-[10px] text-[#7A7069]">Imagem do espaço — aguardando envio</span>
        </div>
      )}
    </div>
  );
}
