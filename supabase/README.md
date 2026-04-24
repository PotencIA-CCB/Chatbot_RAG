# Configuración de Supabase para Chatbot RAG

## Pasos para configurar

### 1. Crear proyecto en Supabase

1. Ir a [supabase.com](https://supabase.com)
2. Crear nuevo proyecto
3. Esperar a que termine el despliegue

### 2. Obtener credenciales

En Settings > API, obtener:
- `SUPABASE_URL`: URL del proyecto (ej: `https://xxxxx.supabase.co`)
- `SUPABASE_ANON_KEY`: Clave pública anon

### 3. Ejecutar schema

En Supabase Dashboard > SQL Editor:

1. Copiar y ejecutar el contenido de `supabase/schema.sql`

O ejecutar via CLI:
```bash
supabase db execute --project-ref YOUR_PROJECT_REF --file supabase/schema.sql
```

### 4. Verificar instalación

Ejecutar en SQL Editor:
```sql
SELECT * FROM documents LIMIT 0;
```

Si no hay errores, la tabla está lista.

## Configuración de variables de entorno

En `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
```

## Modelo de embedding

Groq usa `embed-4` que produce embeddings de **1536 dimensiones**.

Si usas otro modelo de embedding, ajusta:
- El tipo `vector(1536)` en el schema
- El parámetro `dimensions` en la función `match_documents`

## Límites

| Plan | Límite de vectores |
|------|-------------------|
| Free | 500MB storage |
| Pro | 8GB storage |

## Notas

- El índice IVFFlat es óptimo para datasets de menos de 1M vectores
- Para datasets más grandes, considerar HNSW (más rápido pero más memoria)
