import { WA_DEFAULT } from "./data";
import { WhatsAppIcon } from "./social-icons";

export function WhatsAppFloat() {
  return (
    <a
      href={WA_DEFAULT}
      aria-label="Falar com a Camasso no WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-full bg-[#25d366] px-4 py-3.5 text-white shadow-[0_8px_24px_rgba(6,31,30,0.3)] transition-transform hover:scale-[1.04] sm:px-5"
    >
      <WhatsAppIcon size={26} />
      <span className="hidden text-[15px] font-semibold sm:inline">Fale com a gente</span>
    </a>
  );
}
