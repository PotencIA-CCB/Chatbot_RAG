# Chatbot_RAG# Chatbot RAG - Cámara de Comercio de Barranquilla

Chatbot con RAG (Retrieval Augmented Generation) para el programa Máster IA.

## Stack

- **Frontend**: Next.js 15 + Tailwind CSS
- **Orquestación**: n8n
- **Base de datos vectorial**: Supabase (pg_vector)
- **LLM + Embeddings**: Groq API

## Variables de entorno

```bash
# n8n webhook URL
NEXT_PUBLIC_N8N_WEBHOOK_URL=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Desarrollo

```bash
npm install
npm run dev
```

## Arquitectura

```
Usuario → Next.js → n8n Webhook → Groq (embedding)
                                  ↓
                          Supabase (vector search)
                                  ↓
                          Groq (chat + contexto)
                                  ↓
                            Respuesta
```
