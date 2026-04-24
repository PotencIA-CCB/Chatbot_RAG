"use client";

import { Message } from "./ChatWindow";

interface ChatBubbleProps {
  message: Message;
  onFeedback?: (messageId: string, type: "positive" | "negative") => void;
  feedbackState?: "positive" | "negative" | null;
}

export default function ChatBubble({ message, onFeedback, feedbackState }: ChatBubbleProps) {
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
      <div className="flex justify-center animate-fade-in">
        <div className="bg-[#E8EEFB] rounded-2xl px-5 py-3 text-sm text-[#5A6070] font-medium">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in`}>
      <div
        className={`max-w-[80%] rounded-3xl px-5 py-4 shadow-sm transition-all ${
          isUser
            ? "bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] text-white rounded-br-sm"
            : "bg-[#F3F4F6] text-[#141D2E] rounded-bl-sm"
        }`}
        style={!isUser ? { boxShadow: "0 4px 20px rgba(14, 39, 88, 0.08)" } : {}}
      >
        {!isUser && (
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#003087] to-[#004BB5] flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z" fill="white"/>
              </svg>
            </div>
            <span className="text-xs font-medium text-[#003087]">Mástér IA</span>
          </div>
        )}

        <p className="whitespace-pre-wrap break-words leading-relaxed">
          {message.content}
        </p>

        <div className={`flex items-center justify-between mt-2 ${isUser ? "flex-row-reverse" : ""}`}>
          <p
            className={`text-xs ${
              isUser ? "text-white/60" : "text-[#5A6070]"
            }`}
          >
            {formatTime(message.timestamp)}
          </p>

          {isUser && (
            <span className="text-xs text-white/60">Seen</span>
          )}
        </div>
      </div>

      {!isUser && onFeedback && (
        <div className="flex items-center gap-1 mt-2 ml-2">
          <button
            onClick={() => onFeedback(message.id, "positive")}
            className={`p-2 rounded-full transition-all duration-200 hover:scale-110 ${
              feedbackState === "positive"
                ? "bg-green-100 text-green-600"
                : "text-[#5A6070] hover:bg-[#E8EEFB]"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
            </svg>
          </button>
          <button
            onClick={() => onFeedback(message.id, "negative")}
            className={`p-2 rounded-full transition-all duration-200 hover:scale-110 ${
              feedbackState === "negative"
                ? "bg-red-100 text-red-600"
                : "text-[#5A6070] hover:bg-[#E8EEFB]"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 12 4v7a2.31 2.31 0 0 1-2.33 2H7"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}