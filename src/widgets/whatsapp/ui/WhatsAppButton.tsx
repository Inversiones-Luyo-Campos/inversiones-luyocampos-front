import { FaWhatsapp } from "react-icons/fa";

export const WhatsAppButton = () => {
  const WHATSAPP_NUMBER = "51999999999"; // TODO: Reemplazar por número real

  return (
    <a 
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-8 right-8 z-50 p-4 border-4 border-[#160000] bg-white text-[#160000] hover:bg-[#160000] hover:text-white transition-none shadow-[8px_8px_0px_0px_rgba(22,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2"
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      rel="noopener noreferrer"
      target="_blank"
    >
      <FaWhatsapp className="w-8 h-8" />
    </a>
  );
};
