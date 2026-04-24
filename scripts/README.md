# Scripts de Procesamiento de Documentos

## Requisitos

```bash
pip install -r scripts/requirements.txt
```

## Configuración

1. Copiar `.env.example` a `.env`:
```bash
cp scripts/.env.example scripts/.env
```

2. Editar `.env` con tus credenciales:
```bash
GROQ_API_KEY=gsk_xxxxx
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=tu-service-role-key
```

## Uso

### Procesar un archivo PDF

```bash
python scripts/processor.py --input documentos/presentacion.pdf --output chunks.json
```

### Procesar un directorio completo

```bash
python scripts/processor.py --input documentos/ --type directory --output chunks.json
```

### Procesar una URL

```bash
python scripts/processor.py --input "https://ejemplo.com/info" --type url --output chunks.json
```

### Procesar y subir directamente a Supabase

```bash
python scripts/processor.py --input documentos/ --type directory --supabase
```

### Subir archivo JSON existente a Supabase

```bash
python scripts/uploader.py --input chunks.json
```

### Gestionar documentos en Supabase

```bash
# Contar documentos
python scripts/uploader.py --count

# Eliminar todos los documentos
python scripts/uploader.py --clear
```

## Formato de salida

```json
[
  {
    "content": "Texto del chunk...",
    "source": "documento.pdf",
    "metadata": {
      "file_type": ".pdf"
    }
  }
]
```

## Tamaños recomendados

| Tipo de archivo | Tamaño máximo |
|----------------|---------------|
| PDF | 50MB |
| Word | 25MB |
| Excel | 10MB |

## Solución de problemas

### Error: "File not found or unsupported"
- Verificar que la ruta del archivo sea correcta
- Verificar que la extensión del archivo sea soportada

### Error: "GROQ_API_KEY not configured"
- Verificar que `.env` existe en la carpeta `scripts/`
- Verificar que la API key sea correcta

### Error: "Could not connect to Supabase"
- Verificar credenciales en `.env`
- Verificar conexión a internet
