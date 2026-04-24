"use client";

import { useState } from "react";
import { Star, Send, X, ThumbsUp, ThumbsDown } from "lucide-react";

interface FeedbackPanelProps {
  onSubmit: (rating: number, comment: string, feedbackType: "positive" | "negative") => void;
  onSkip: () => void;
  onClose: () => void;
}

export default function FeedbackPanel({ onSubmit, onSkip, onClose }: FeedbackPanelProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [feedbackType, setFeedbackType] = useState<"positive" | "negative" | null>(null);

  const handleSubmit = () => {
    if (rating > 0 || comment.trim()) {
      onSubmit(rating, comment, feedbackType || "positive");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#FAFBFF] animate-fade-in">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#DADEE7]">
        <h3 className="font-heading font-bold text-lg text-[#141D2E]">Feedback</h3>
        <button
          onClick={onClose}
          className="p-2 text-[#5A6070] hover:text-[#141D2E] hover:bg-[#F3F4F6] rounded-full transition-all duration-200"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#003087] to-[#004BB5] flex items-center justify-center shadow-lg mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z" fill="white"/>
          </svg>
        </div>

        <h2 className="font-heading font-bold text-xl text-[#141D2E] mb-2 text-center">
          ¿Cómo fue tu experiencia?
        </h2>
        <p className="text-[#5A6070] text-center mb-8">
          Tu opinión nos ayuda a mejorar el asistente.
        </p>

        <div className="flex items-center gap-1 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(star)}
              className="p-1 transition-all duration-200 hover:scale-110"
            >
              <Star
                size={32}
                className={`transition-all duration-200 ${
                  star <= (hoverRating || rating)
                    ? "text-[#F59E0B] fill-[#F59E0B]"
                    : "text-[#DADEE7]"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setFeedbackType("positive")}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 ${
              feedbackType === "positive"
                ? "bg-green-100 text-green-700 border-2 border-green-300"
                : "bg-[#F3F4F6] text-[#5A6070] border-2 border-transparent hover:border-green-200"
            }`}
          >
            <ThumbsUp size={20} />
            <span className="font-medium">¡Bien!</span>
          </button>
          <button
            onClick={() => setFeedbackType("negative")}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 ${
              feedbackType === "negative"
                ? "bg-red-100 text-red-700 border-2 border-red-300"
                : "bg-[#F3F4F6] text-[#5A6070] border-2 border-transparent hover:border-red-200"
            }`}
          >
            <ThumbsDown size={20} />
            <span className="font-medium">Mejorable</span>
          </button>
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Cuéntanos más sobre tu experiencia (opcional)..."
          className="w-full max-w-md bg-white border border-[#DADEE7] rounded-2xl px-5 py-4 text-[#141D2E] placeholder:text-[#5A6070] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent resize-none transition-all text-base"
          rows={4}
        />

        <div className="flex items-center gap-3 mt-8">
          <button
            onClick={onSkip}
            className="px-6 py-3 text-[#5A6070] font-medium hover:text-[#141D2E] transition-all duration-200"
          >
            Omitir
          </button>
          <button
            onClick={handleSubmit}
            disabled={!rating && !comment.trim()}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-semibold rounded-2xl hover:from-[#7C3AED] hover:to-[#6D28D9] disabled:from-[#DADEE7] disabled:to-[#E8EEFB] disabled:cursor-not-allowed disabled:text-[#5A6070] transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-none"
          >
            <Send size={18} />
            <span>Enviar Feedback</span>
          </button>
        </div>
      </div>
    </div>
  );
}