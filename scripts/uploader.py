"""
Módulo para subir documentos a Supabase
"""

import os
from typing import List
from supabase import create_client, Client

from scripts.processor import DocumentChunk
from scripts.embedder import Embedder


def get_supabase_client() -> Client:
    """Obtiene cliente de Supabase"""
    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_KEY")

    if not url or not key:
        raise ValueError("SUPABASE_URL y SUPABASE_SERVICE_KEY deben estar configuradas")

    return create_client(url, key)


def upload_to_supabase(
    chunks: List[DocumentChunk],
    embedder: Embedder,
    batch_size: int = 50
):
    """Sube chunks a Supabase con sus embeddings"""

    if not chunks:
        print("No hay chunks para subir")
        return

    supabase = get_supabase_client()
    total_batches = (len(chunks) + batch_size - 1) // batch_size

    print(f"Subiendo {len(chunks)} chunks en {total_batches} batches...")

    for i in range(0, len(chunks), batch_size):
        batch = chunks[i:i + batch_size]
        batch_num = i // batch_size + 1

        print(f"  Batch {batch_num}/{total_batches}...")

        texts = [chunk.content for chunk in batch]
        embeddings = embedder.create_embeddings(texts)

        records = []
        for chunk, embedding in zip(batch, embeddings):
            records.append({
                "content": chunk.content,
                "source": chunk.source,
                "metadata": chunk.metadata,
                "embedding": embedding
            })

        try:
            response = supabase.table("documents").insert(records).execute()
            print(f"    ✓ {len(response.data)} registros insertados")
        except Exception as e:
            print(f"    ✗ Error: {e}")

    print("✓ Carga completada")


def clear_documents():
    """Elimina todos los documentos de Supabase"""
    supabase = get_supabase_client()

    try:
        response = supabase.rpc("clear_documents").execute()
        print(f"Eliminados {response.data} documentos")
    except Exception as e:
        supabase.table("documents").delete().neq("id", "00000000-0000-0000-0000-000000000000").execute()
        print("Documentos eliminados")


def get_document_count() -> int:
    """Obtiene el número de documentos en Supabase"""
    supabase = get_supabase_client()
    response = supabase.table("documents").select("id", count="exact").execute()
    return response.count


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Gestionar documentos en Supabase")
    parser.add_argument("--clear", action="store_true", help="Eliminar todos los documentos")
    parser.add_argument("--count", action="store_true", help="Contar documentos")

    args = parser.parse_args()

    if args.clear:
        confirm = input("¿Eliminar TODOS los documentos? (yes/no): ")
        if confirm.lower() == "yes":
            clear_documents()

    if args.count:
        count = get_document_count()
        print(f"Documentos en Supabase: {count}")
