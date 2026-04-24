"""
Módulo para hacer chunking de texto
"""

from typing import List


def chunk_text(
    text: str,
    chunk_size: int = 500,
    overlap: int = 50,
    separator: str = "\n"
) -> List[str]:
    """
    Divide texto en chunks con solapamiento.

    Args:
        text: Texto a dividir
        chunk_size: Número aproximado de caracteres por chunk
        overlap: Número de caracteres que se solapan entre chunks
        separator: Separador usado para dividir (por defecto saltos de línea)

    Returns:
        Lista de chunks de texto
    """
    if not text or len(text.strip()) == 0:
        return []

    chunks = []
    paragraphs = text.split(separator)

    current_chunk = []
    current_size = 0

    for paragraph in paragraphs:
        paragraph = paragraph.strip()
        if not paragraph:
            continue

        para_size = len(paragraph)

        if current_size + para_size + len(current_chunk) <= chunk_size:
            current_chunk.append(paragraph)
            current_size += para_size
        else:
            if current_chunk:
                chunks.append("\n".join(current_chunk))

            if overlap > 0 and len(current_chunk) > 1:
                overlap_text = "\n".join(current_chunk)
                overlap_start = max(0, len(overlap_text) - overlap)
                restart = overlap_text[overlap_start:]
                current_chunk = [restart] if restart.strip() else []
                current_size = len(restart)
            else:
                current_chunk = []
                current_size = 0

            if para_size <= chunk_size:
                current_chunk.append(paragraph)
                current_size = para_size
            else:
                sub_chunks = _split_long_paragraph(paragraph, chunk_size)
                for i, sub in enumerate(sub_chunks):
                    if i == len(sub_chunks) - 1:
                        current_chunk.append(sub)
                        current_size = len(sub)
                    else:
                        chunks.append(sub)

    if current_chunk and current_size > 0:
        chunks.append("\n".join(current_chunk))

    return [c.strip() for c in chunks if c.strip()]


def _split_long_paragraph(text: str, max_size: int) -> List[str]:
    """Divide un párrafo largo en sub-chunks"""
    words = text.split()
    chunks = []
    current_chunk = []
    current_size = 0

    for word in words:
        word_size = len(word) + 1

        if current_size + word_size <= max_size:
            current_chunk.append(word)
            current_size += word_size
        else:
            if current_chunk:
                chunks.append(" ".join(current_chunk))
            current_chunk = [word]
            current_size = word_size

    if current_chunk:
        chunks.append(" ".join(current_chunk))

    return chunks
