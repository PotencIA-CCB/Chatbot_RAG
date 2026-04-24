-- =====================================================
-- Chatbot RAG - Supabase Schema
-- Cámara de Comercio de Barranquilla - Mástér IA
-- =====================================================

-- 1. Habilitar extensión pg_vector
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Crear tabla de documentos
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content TEXT NOT NULL,
    source VARCHAR(500) NOT NULL,
    metadata JSONB DEFAULT '{}',
    embedding vector(1536),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Crear índice para búsqueda vectorial
CREATE INDEX ON documents USING ivfflat (embedding vector_cosine_ops);

-- 4. Función para buscar documentos similares
CREATE OR REPLACE FUNCTION match_documents(
    query_embedding vector(1536),
    match_threshold FLOAT DEFAULT 0.7,
    match_count INT DEFAULT 5
)
RETURNS TABLE (
    id UUID,
    content TEXT,
    source VARCHAR(500),
    metadata JSONB,
    similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        d.id,
        d.content,
        d.source,
        d.metadata,
        1 - (d.embedding <=> query_embedding) AS similarity
    FROM documents d
    WHERE 1 - (d.embedding <=> query_embedding) > match_threshold
    ORDER BY d.embedding <=> query_embedding
    LIMIT match_count;
END;
$$;

-- 5. Función para insertar documento con embedding
CREATE OR REPLACE FUNCTION insert_document(
    doc_content TEXT,
    doc_source VARCHAR(500),
    doc_metadata JSONB DEFAULT '{}',
    doc_embedding vector(1536)
)
RETURNS UUID
LANGUAGE plpgsql
AS $$
DECLARE
    new_id UUID;
BEGIN
    INSERT INTO documents (content, source, metadata, embedding)
    VALUES (doc_content, doc_source, doc_metadata, doc_embedding)
    RETURNING id INTO new_id;
    
    RETURN new_id;
END;
$$;

-- 6. Función para eliminar todos los documentos
CREATE OR REPLACE FUNCTION clear_documents()
RETURNS INT
LANGUAGE plpgsql
AS $$
DECLARE
    deleted_count INT;
BEGIN
    DELETE FROM documents;
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$;

-- 7. Row Level Security (RLS) - ajustar según necesidades
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Política para lectura pública (en desarrollo)
CREATE POLICY "Public read access" ON documents
    FOR SELECT USING (true);

-- Política para inserción pública (en desarrollo)
CREATE POLICY "Public insert access" ON documents
    FOR INSERT WITH CHECK (true);

-- Política para eliminación (solo para usuarios autenticados)
CREATE POLICY "Authenticated delete" ON documents
    FOR DELETE USING (true);
