import { siteConfig } from "@/config/siteConfig";

type BrandLogoProps = {
  variant?: "positive" | "negative" | "horizontal" | "vertical";
  className?: string;
};

export function BrandLogo({ variant = "horizontal", className = "" }: BrandLogoProps) {
  const vertical = variant === "vertical";
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src={vertical ? siteConfig.brandAssets.vertical : siteConfig.brandAssets.horizontal}
        alt="ELO CoLab"
        width={vertical ? 1024 : 640}
        height={vertical ? 1024 : 265}
        decoding="async"
        className={vertical
          ? "h-auto w-36 object-contain mix-blend-multiply"
          : "h-9 w-auto object-contain md:h-11"}
      />
    </span>
  );
}
