"use client";

import { useState, FormEvent } from "react";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => Promise<void>;
  isLoading: boolean;
}

export default function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const message = input.trim();
    setInput("");
    await onSend(message);
  };

  return (
    <footer className="bg-surface border-t border-border p-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto flex gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu pregunta aquí..."
          disabled={isLoading}
          className="flex-1 bg-surface-alt border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary-medium focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-accent hover:bg-accent/90 disabled:bg-border disabled:cursor-not-allowed text-primary-deep font-semibold rounded-xl px-6 py-3 transition-all flex items-center gap-2 shadow-brand hover:shadow-brand-lg"
        >
          <span className="hidden sm:inline">Enviar</span>
          <Send size={18} />
        </button>
      </form>
      <p className="max-w-3xl mx-auto mt-2 text-xs text-muted text-center">
        Mástér IA puede cometer errores. Verifica información importante.
      </p>
    </footer>
  );
}