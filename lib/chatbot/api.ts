import type { ChatRequest, ChatResponse } from "./types";

const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

export async function sendChatMessage(
  request: ChatRequest
): Promise<ChatResponse> {
  if (!N8N_WEBHOOK_URL) {
    throw new Error("NEXT_PUBLIC_N8N_WEBHOOK_URL no está configurada");
  }

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  return response.json();
}