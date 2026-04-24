"use client";

import { useState, useRef, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import ChatBubble from "./ChatBubble";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";
import InitialScreen from "./InitialScreen";
import FeedbackPanel from "./FeedbackPanel";

export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  feedbackState?: "positive" | "negative" | null;
}

type Screen = "initial" | "chat" | "feedback";

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content: "¡Hola! 👋 Soy el asistente virtual del **Mástér IA** de la Cámara de Comercio de Barranquilla. Puedo responder tus preguntas sobre el programa, sus niveles, metodología, costos y proceso de inscripción. ¿En qué puedo ayudarte hoy?",
  timestamp: new Date(),
};

export default function ChatWindow() {
  const [screen, setScreen] = useState<Screen>("initial");
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSelectQuestion = (question: string) => {
    setScreen("chat");
    handleSendMessage(question);
  };

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

      if (!webhookUrl) {
        throw new Error("NEXT_PUBLIC_N8N_WEBHOOK_URL no está configurada");
      }

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: content,
          history: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response || "Lo siento, no pude procesar tu mensaje. Por favor, intenta de nuevo.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "⚠️ Estoy experimentando dificultades técnicas. Por favor, intenta de nuevo en unos momentos.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedback = (messageId: string, type: "positive" | "negative") => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, feedbackState: type } : msg
      )
    );
  };

  const handleSubmitFeedback = (rating: number, comment: string, feedbackType: "positive" | "negative") => {
    console.log("Feedback submitted:", { rating, comment, feedbackType });
    setScreen("initial");
    setMessages([WELCOME_MESSAGE]);
  };

  const handleSkipFeedback = () => {
    setScreen("initial");
    setMessages([WELCOME_MESSAGE]);
  };

  const handleQuickAction = (action: string) => {
    if (action === "hint") {
      setShowSuggestions(!showSuggestions);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl h-[700px] max-h-[90vh] bg-white rounded-[24px] shadow-[0_25px_80px_rgba(14,39,88,0.15)] overflow-hidden flex flex-col">
        <ChatHeader onClose={() => setScreen("initial")} showClose={screen === "chat"} />

        {screen === "initial" && (
          <InitialScreen onSelectQuestion={handleSelectQuestion} />
        )}

        {screen === "chat" && (
          <>
            <main className="flex-1 overflow-y-auto p-6 bg-[#FAFBFF]">
              <div className="space-y-4">
                {messages.map((message) => (
                  <ChatBubble
                    key={message.id}
                    message={message}
                    onFeedback={message.role === "assistant" ? handleFeedback : undefined}
                    feedbackState={message.feedbackState}
                  />
                ))}
                {isLoading && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            </main>

            <ChatInput onSend={handleSendMessage} isLoading={isLoading} onQuickAction={handleQuickAction} />
          </>
        )}

        {screen === "feedback" && (
          <FeedbackPanel
            onSubmit={handleSubmitFeedback}
            onSkip={handleSkipFeedback}
            onClose={() => setScreen("chat")}
          />
        )}
      </div>
    </div>
  );
}