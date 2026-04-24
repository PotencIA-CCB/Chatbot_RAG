# Configuración de n8n - Chatbot RAG

## Importar Workflow

1. Abrir n8n (local o cloud)
2. Ir a **Workflows** > **Import from File**
3. Seleccionar `n8n/workflow.json`

## Configurar Credentials

### 1. Groq API

1. Crear cuenta en [console.groq.com](https://console.groq.com)
2. Obtener API key desde API Keys
3. En n8n: **Credentials** > **+ New** > **Header Auth**
   - Name: `GROQ_API_KEY`
   - Header Name: `Authorization`
   - Header Value: `Bearer tu-api-key`

### 2. Supabase

1. En n8n: **Credentials** > **+ New** > **Supabase API**
2. Ingresar:
   - **API URL**: `https://tu-proyecto.supabase.co`
   - **API Key**: Tu `service_role` o `anon` key desde Supabase > Settings > API

## Configurar Variables de Entorno

En n8n, agregar las variables de entorno:

```bash
GROQ_API_KEY=gsk_xxxxx
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=tu-supabase-key
```

## Webhook URL

Después de activar el workflow, la URL del webhook será:
```
https://tu-n8n.com/webhook/chat
```

Esta URL debe configurarse en Next.js como `NEXT_PUBLIC_N8N_WEBHOOK_URL`.

## Estructura del Workflow

```
Webhook (POST /chat)
    │
    ├─→ Groq - Create Embedding (pregunta → embedding)
    │           │
    │           ▼
    │    Supabase - Vector Search (buscar documentos similares)
    │           │
    │           ▼
    │    Groq - Chat Completion (contexto + pregunta → respuesta)
    │           │
    │           ▼
    └─← Respond (devolver JSON al cliente)
```

## Testing

### Probar con curl

```bash
curl -X POST https://tu-n8n.com/webhook/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "¿Cuáles son los niveles del programa?",
    "history": []
  }'
```

### Respuesta esperada

```json
{
  "response": "El Mástér IA tiene 3 niveles...",
  "sources": [
    {
      "content": "...",
      "source": "documento1.pdf",
      "similarity": 0.85
    }
  ]
}
```

## Solución de problemas

### Error: "Could not decrypt credentials"

Falta configurar las credenciales en n8n. Verificar paso 2.

### Error: "Connection refused" en Supabase

Verificar que la API URL y key sean correctos.

### Error: "Model not found" en Groq

Verificar que el nombre del modelo sea correcto. Modelos disponibles:
- `llama-3.3-70b-versatile`
- `mixtral-8x7b-32768`

### Sin resultados en búsqueda vectorial

Verificar que los documentos estén cargados en Supabase con embeddings.
