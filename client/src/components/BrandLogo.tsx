type BrandLogoProps = {
  variant?: "positive" | "negative" | "horizontal";
  className?: string;
  showColab?: boolean;
};

export function BrandLogo({ variant = "positive", className = "", showColab = true }: BrandLogoProps) {
  const src = variant === "negative" ? "/brand/elo-logo-negativo.png" : "/brand/elo-logo-principal.png";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={variant === "horizontal" ? "/brand/elo-logo-horizontal.png" : src}
        onError={(event) => {
          if (variant === "horizontal") event.currentTarget.src = "/brand/elo-logo-principal.png";
        }}
        alt="ELO Odontologia"
        className="h-11 w-auto max-w-[150px] object-contain md:h-[3.15rem]"
      />
      {showColab && <span aria-hidden="true" className="h-8 w-px bg-[#D0C7BE]" />}
      {showColab && <span className={`text-[13px] font-light tracking-[0.18em] ${variant === "negative" ? "text-[#F7F5F2]" : "text-[#514B46]"}`}>CoLab</span>}
    </span>
  );
}
