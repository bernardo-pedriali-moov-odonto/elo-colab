import { siteConfig } from "@/config/siteConfig";

type BrandLogoProps = {
  variant?: "positive" | "negative" | "horizontal" | "vertical";
  className?: string;
};

export function BrandLogo({ variant = "horizontal", className = "" }: BrandLogoProps) {
  const vertical = variant === "vertical";
  return (
    <span className={`inline-flex items-center ${!vertical && variant !== "negative" ? "rounded-sm bg-[#514B46] px-3 py-2" : ""} ${className}`}>
      <img
        src={vertical ? siteConfig.brandAssets.vertical : siteConfig.brandAssets.horizontal}
        alt="ELO CoLab"
        className={vertical
          ? "h-auto w-36 object-contain mix-blend-multiply"
          : "h-9 w-auto object-contain md:h-11"}
      />
    </span>
  );
}
