"use client";

import { useState, FormEvent, useRef, useEffect } from "react";
import { Send, Paperclip, Smile, Lightbulb } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  onQuickAction?: (action: string) => void;
}

export default function ChatInput({ onSend, isLoading, onQuickAction }: ChatInputProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isLoading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const message = input.trim();
    setInput("");
    onSend(message);
  };

  return (
    <footer className="bg-white border-t border-[#DADEE7] p-4">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3"
      >
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
            disabled={isLoading}
            className="w-full bg-[#F4F6FA] border border-[#DADEE7] rounded-2xl px-5 py-4 pr-24 text-[#141D2E] placeholder:text-[#5A6070] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all text-base"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button
              type="button"
              className="p-2 text-[#5A6070] hover:text-[#8B5CF6] hover:bg-[#F3F4F6] rounded-full transition-all duration-200 hover:scale-110"
              title="Adjuntar archivo"
            >
              <Paperclip size={18} />
            </button>
            <button
              type="button"
              className="p-2 text-[#5A6070] hover:text-[#8B5CF6] hover:bg-[#F3F4F6] rounded-full transition-all duration-200 hover:scale-110"
              title="Emoji"
            >
              <Smile size={18} />
            </button>
            <button
              type="button"
              onClick={() => onQuickAction?.("hint")}
              className="p-2 text-[#5A6070] hover:text-[#8B5CF6] hover:bg-[#F3F4F6] rounded-full transition-all duration-200 hover:scale-110"
              title="Sugerencias"
            >
              <Lightbulb size={18} />
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#6D28D9] disabled:from-[#DADEE7] disabled:to-[#E8EEFB] disabled:cursor-not-allowed text-white disabled:text-[#5A6070] font-semibold rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-none active:scale-95"
        >
          {isLoading ? (
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Send size={22} />
          )}
        </button>
      </form>

      <div className="flex items-center justify-between mt-3 px-1">
        <p className="text-xs text-[#5A6070]">
          Mástér IA puede cometer errores. Verifica información importante.
        </p>
        <div className="flex items-center gap-1 text-xs text-[#5A6070]">
          <span>Impulsado por</span>
          <span className="font-semibold text-[#003087]">Groq AI</span>
        </div>
      </div>
    </footer>
  );
}