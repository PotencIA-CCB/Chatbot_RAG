"use client";

import type { Message } from "./ChatWindow";

interface ChatBubbleProps {
  message: Message;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isSystem) {
    return (
      <div className="flex justify-center">
        <div className="bg-[#E8EEFB] rounded-2xl px-5 py-3 text-sm text-[#5A6070] font-medium">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-5 py-4 shadow-sm transition-all ${
          isUser
            ? "bg-gradient-to-br from-[#004BB5] to-[#003087] text-white rounded-br-sm"
            : "bg-white border border-[#DADEE7] text-[#141D2E] rounded-bl-sm"
        }`}
        style={!isUser ? { boxShadow: "0 4px 20px rgba(14, 39, 88, 0.08)" } : {}}
      >
        <p className="whitespace-pre-wrap break-words leading-relaxed">
          {message.content}
        </p>
        <p
          className={`text-xs mt-2 ${
            isUser ? "text-white/60" : "text-[#5A6070]"
          }`}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}