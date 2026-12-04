import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { assetUrl } from "@/lib/assets";
export function FloatingWhatsApp() {
  return <a href={whatsappUrl(siteConfig.whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className="elo-cta focus-ring fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#D0C7BE] bg-[#514B46] text-[#F7F5F2] shadow-[0_8px_24px_rgba(81,75,70,.2)] transition-colors hover:bg-[#B28A67] md:bottom-7 md:right-7" aria-label="Conversar com a equipe ELO CoLab pelo WhatsApp"><img src={assetUrl("brand/whatsapp.png")} alt="" aria-hidden="true" width={24} height={24} className="h-6 w-6 object-contain" /></a>;
}
