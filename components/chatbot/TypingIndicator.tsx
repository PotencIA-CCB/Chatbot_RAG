"use client";

export default function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div
        className="bg-white border border-[#DADEE7] rounded-3xl rounded-bl-sm px-5 py-4"
        style={{ boxShadow: "0 4px 20px rgba(14, 39, 88, 0.08)" }}
      >
        <div className="flex gap-1.5 items-center">
          <span
            className="w-2.5 h-2.5 bg-[#5A6070] rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-2.5 h-2.5 bg-[#5A6070] rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-2.5 h-2.5 bg-[#5A6070] rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
}