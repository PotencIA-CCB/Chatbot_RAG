export interface DocumentChunk {
  id: string;
  content: string;
  source: string;
  embedding?: number[];
  created_at?: string;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface ChatRequest {
  message: string;
  history: ChatMessage[];
}

export interface ChatResponse {
  response: string;
  sources?: {
    source: string;
    content: string;
    score: number;
  }[];
}

export interface SearchResult {
  id: string;
  content: string;
  source: string;
  similarity: number;
}