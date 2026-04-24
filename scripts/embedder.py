"""
Módulo para crear embeddings usando Groq API
"""

import os
from typing import List, Dict, Any
from groq import Groq

from dotenv import load_dotenv

load_dotenv()


class Embedder:
    def __init__(self, model: str = "embed-4"):
        self.model = model
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise ValueError("GROQ_API_KEY no está configurada")
        self.client = Groq(api_key=api_key)

    def create_embedding(self, text: str) -> List[float]:
        """Crea embedding para un texto"""
        response = self.client.embeddings.create(
            model=self.model,
            input=text
        )
        return response.data[0].embedding

    def create_embeddings(self, texts: List[str], batch_size: int = 100) -> List[List[float]]:
        """Crea embeddings para múltiples textos en batches"""
        all_embeddings = []

        for i in range(0, len(texts), batch_size):
            batch = texts[i:i + batch_size]
            response = self.client.embeddings.create(
                model=self.model,
                input=batch
            )
            embeddings = [item.embedding for item in response.data]
            all_embeddings.extend(embeddings)
            print(f"  Batch {i // batch_size + 1}: {len(batch)} textos")

        return all_embeddings


class ChatGroq:
    def __init__(self, model: str = "llama-3.3-70b-versatile"):
        self.model = model
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise ValueError("GROQ_API_KEY no está configurada")
        self.client = Groq(api_key=api_key)

    def chat(
        self,
        system_prompt: str,
        user_message: str,
        context: str = "",
        temperature: float = 0.3,
        max_tokens: int = 1024
    ) -> str:
        """Genera una respuesta de chat"""

        if context:
            full_message = f"Contexto:\n{context}\n\nPregunta: {user_message}"
        else:
            full_message = user_message

        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": full_message}
        ]

        response = self.client.chat.completions.create(
            model=self.model,
            messages=messages,
            temperature=temperature,
            max_tokens=max_tokens
        )

        return response.choices[0].message.content
