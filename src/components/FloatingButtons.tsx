import { useState } from "react";
import { ChatBot } from "./ChatBot";
import "./FloatingButtons.css";

export function FloatingButtons() {
  const [chatbotOpen, setChatbotOpen] = useState(false);

  const handleWhatsApp = () => {
    const phoneNumber = "33612345678"; // À remplacer par le vrai numéro
    const message = encodeURIComponent(
      "Bonjour, j'aimerais des informations sur La Terrasse.",
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <>
      <div className="floating-buttons">
        {/* Bouton WhatsApp */}
        <button
          className="floating-btn floating-btn--whatsapp"
          onClick={handleWhatsApp}
          aria-label="Contactez-nous sur WhatsApp"
          title="WhatsApp"
        >
          <svg
            className="floating-btn__icon"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004c-1.022 0-1.827-.326-1.827-1.42 0-1.093.805-1.425 1.831-1.425 1.02 0 1.833.332 1.833 1.425-.002 1.093-.808 1.42-1.833 1.42zm5.905-9.2c-6.441 0-11.694 5.27-11.694 11.748 0 2.062.547 4.118 1.586 5.945L.5 24l6.986-2.054a11.765 11.765 0 005.669 1.438h.006c6.444 0 11.693-5.268 11.693-11.748 0-3.14-1.218-6.084-3.432-8.288-2.214-2.203-5.16-3.415-8.282-3.415" />
          </svg>
        </button>

        {/* Bouton Chatbot */}
        <button
          className="floating-btn floating-btn--message"
          onClick={() => setChatbotOpen(!chatbotOpen)}
          aria-label="Ouvrir le chatbot"
          title="Assistant"
        >
          <span className="floating-btn__icon">💬</span>
        </button>
      </div>

      <ChatBot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
    </>
  );
}
