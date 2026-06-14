import { useState, useRef, useEffect } from "react";
import "./ChatBot.css";

interface Message {
  id: string;
  type: "user" | "bot";
  text: string;
  timestamp: Date;
}

const BOT_RESPONSES: Record<string, string> = {
  default:
    "Bonjour ! 👋 Comment puis-je vous aider ? Posez-moi vos questions sur nos services, menus ou réservations.",
  reservation:
    "Pour faire une réservation, veuillez nous appeler au 01 23 45 67 89 ou remplir le formulaire de contact.",
  menu: "Nous proposons 3 menus principaux: Découverte, Gastronomique et Végétarien. Lequel vous intéresse ?",
  services:
    "Nous proposons 4 services: Restaurant, Événementiel, Traiteur et Cave à Vin. Que souhaitez-vous ?",
  horaires:
    "Nous sommes ouvert du mardi au dimanche, 11h-14h et 19h-23h. Fermé le lundi.",
  contact:
    "Vous pouvez nous contacter au 01 23 45 67 89 ou par email à contact@laterasse.fr",
};

const KEYWORDS: Record<string, string> = {
  reservation: "reservation|réservation|réserver|book|booking",
  menu: "menu|carte|plat|manger",
  services: "service|événement|événementiel|traiteur|cave|vin",
  horaires: "horaires|ouvert|fermeture|heure",
  contact: "contact|téléphone|appel|email|adresse",
};

function getBotResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  for (const [key, regex] of Object.entries(KEYWORDS)) {
    if (new RegExp(regex, "i").test(lowerMessage)) {
      return BOT_RESPONSES[key];
    }
  }

  return BOT_RESPONSES.default;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ChatBot({ isOpen, onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      text: BOT_RESPONSES.default,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Ajouter le message utilisateur
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simuler un délai de réponse du bot
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        text: getBotResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div className="chatbot-overlay" onClick={onClose}>
      <div className="chatbot-container" onClick={(e) => e.stopPropagation()}>
        <div className="chatbot-header">
          <h3>Assistant La Terrasse</h3>
          <button
            className="chatbot-close"
            onClick={onClose}
            aria-label="Fermer le chat"
          >
            ✕
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`chatbot-message chatbot-message--${message.type}`}
            >
              <div className="chatbot-message__content">{message.text}</div>
              <div className="chatbot-message__time">
                {message.timestamp.toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="chatbot-message chatbot-message--bot">
              <div className="chatbot-message__content">
                <span className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="chatbot-form">
          <input
            type="text"
            className="chatbot-input"
            placeholder="Votre message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="chatbot-submit"
            disabled={isLoading}
            aria-label="Envoyer"
          >
            📤
          </button>
        </form>
      </div>
    </div>
  );
}
