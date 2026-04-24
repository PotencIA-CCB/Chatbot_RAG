"use client";

import { ArrowLeft, X } from "lucide-react";

interface ChatHeaderProps {
  onClose?: () => void;
  showClose?: boolean;
}

export default function ChatHeader({ onClose, showClose }: ChatHeaderProps) {
  return (
    <header
      className="px-6 py-5 text-white relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #003087 0%, #004BB5 60%, #0066CC 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="relative flex items-center gap-4">
        {showClose && onClose && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-all duration-200"
          >
            <ArrowLeft size={20} />
          </button>
        )}

        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <div className="flex-1">
          <h1 className="font-heading font-bold text-xl tracking-tight">
            Mástér IA
          </h1>
          <p className="text-sm text-white/80 font-medium">
            Cámara de Comercio de Barranquilla
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C8FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00C8FF]" />
          </span>
          <span className="text-sm font-medium">En línea</span>
        </div>

        {showClose && onClose && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-all duration-200"
          >
            <X size={20} />
          </button>
        )}
      </div>
    </header>
  );
}