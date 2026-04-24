"use client";

import { Message } from "./ChatWindow";

interface InitialScreenProps {
  onSelectQuestion: (question: string) => void;
}

const FAQ_QUESTIONS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    question: "¿Cuáles son los niveles del Mástér IA?",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    question: "¿Cuál es la metodología de enseñanza?",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    question: "¿Cuánto cuesta el programa?",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    question: "¿Cómo es el proceso de inscripción?",
  },
];

const QUICK_ACTIONS = [
  "Ver brochure",
  "Hablar con un asesor",
  "Conocer fechas de inicio",
];

export default function InitialScreen({ onSelectQuestion }: InitialScreenProps) {
  return (
    <div className="flex-1 flex flex-col bg-[#FAFBFF]">
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#003087] to-[#004BB5] flex items-center justify-center shadow-lg mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z" fill="white"/>
          </svg>
        </div>

        <h2 className="font-heading font-bold text-2xl text-[#141D2E] mb-2 text-center">
          ¡Hola! Soy tu asistente del Mástér IA
        </h2>
        <p className="text-[#5A6070] text-center mb-8 max-w-md">
          Puedo responder tus preguntas sobre el programa, sus niveles, metodología, costos y proceso de inscripción.
        </p>

        <div className="w-full max-w-md space-y-3">
          {FAQ_QUESTIONS.map((item, index) => (
            <button
              key={index}
              onClick={() => onSelectQuestion(item.question)}
              className="w-full flex items-center gap-3 bg-white border border-[#DADEE7] rounded-2xl px-5 py-4 text-left hover:border-[#8B5CF6] hover:shadow-brand transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] flex items-center justify-center text-[#003087] group-hover:bg-[#8B5CF6]/10 group-hover:text-[#8B5CF6] transition-all duration-200">
                {item.icon}
              </div>
              <span className="flex-1 text-[#141D2E] font-medium">{item.question}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#5A6070] group-hover:text-[#8B5CF6] group-hover:translate-x-1 transition-all duration-200">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {QUICK_ACTIONS.map((action, index) => (
            <button
              key={index}
              onClick={() => onSelectQuestion(action)}
              className="px-4 py-2 bg-[#F3F4F6] text-[#5A6070] rounded-full text-sm font-medium hover:bg-[#8B5CF6]/10 hover:text-[#8B5CF6] transition-all duration-200"
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border-t border-[#DADEE7] p-4">
        <div className="flex items-center justify-center gap-2 text-xs text-[#5A6070]">
          <span>Impulsado por</span>
          <span className="font-semibold text-[#003087]">Groq AI</span>
        </div>
      </div>
    </div>
  );
}