"""
Script para procesar documentos y crear embeddings
para el Chatbot RAG del Mástér IA
"""

import os
import sys
import json
import traceback
from pathlib import Path
from typing import List, Dict, Any, Optional
from dataclasses import dataclass

import pdfplumber
from docx import Document
import pandas as pd
from bs4 import BeautifulSoup
import requests
from dotenv import load_dotenv

sys.path.append(str(Path(__file__).parent.parent))
from scripts.embedder import Embedder
from scripts.chunker import chunk_text

load_dotenv()


@dataclass
class DocumentChunk:
    content: str
    source: str
    metadata: Dict[str, Any]


class DocumentProcessor:
    def __init__(self):
        self.embedder = Embedder()
        self.chunk_size = 500
        self.chunk_overlap = 50

    def extract_from_pdf(self, file_path: str) -> List[str]:
        """Extrae texto de archivos PDF"""
        texts = []
        try:
            with pdfplumber.open(file_path) as pdf:
                for page in pdf.pages:
                    text = page.extract_text()
                    if text:
                        texts.append(text)
        except Exception as e:
            print(f"Error extrayendo PDF {file_path}: {e}")
        return texts

    def extract_from_docx(self, file_path: str) -> List[str]:
        """Extrae texto de archivos Word (.docx)"""
        texts = []
        try:
            doc = Document(file_path)
            full_text = []
            for para in doc.paragraphs:
                if para.text.strip():
                    full_text.append(para.text)

            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        if cell.text.strip():
                            full_text.append(cell.text)

            texts.append("\n".join(full_text))
        except Exception as e:
            print(f"Error extrayendo DOCX {file_path}: {e}")
        return texts

    def extract_from_excel(self, file_path: str) -> List[str]:
        """Extrae texto de archivos Excel (.xlsx, .xls)"""
        texts = []
        try:
            excel_file = pd.ExcelFile(file_path)
            for sheet_name in excel_file.sheet_names:
                df = pd.read_excel(excel_file, sheet_name=sheet_name)
                for column in df.columns:
                    for value in df[column].dropna().astype(str):
                        if value.strip():
                            texts.append(f"{column}: {value}")
        except Exception as e:
            print(f"Error extrayendo Excel {file_path}: {e}")
        return texts

    def extract_from_url(self, url: str) -> List[str]:
        """Extrae texto de URLs"""
        texts = []
        try:
            response = requests.get(url, timeout=30)
            response.raise_for_status()
            soup = BeautifulSoup(response.content, "html.parser")

            for script in soup(["script", "style", "nav", "footer", "header"]):
                script.decompose()

            text = soup.get_text(separator="\n", strip=True)
            lines = [line.strip() for line in text.split("\n") if line.strip()]
            texts.append("\n".join(lines))
        except Exception as e:
            print(f"Error extrayendo URL {url}: {e}")
        return texts

    def extract_from_txt(self, file_path: str) -> List[str]:
        """Extrae texto de archivos TXT"""
        texts = []
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                texts.append(f.read())
        except Exception as e:
            print(f"Error extrayendo TXT {file_path}: {e}")
        return texts

    def process_file(self, file_path: str) -> List[DocumentChunk]:
        """Procesa un archivo según su tipo"""
        path = Path(file_path)
        chunks = []
        texts = []

        if not path.exists():
            print(f"Archivo no encontrado: {file_path}")
            return chunks

        extension = path.suffix.lower()

        if extension == ".pdf":
            texts = self.extract_from_pdf(file_path)
        elif extension in [".docx", ".doc"]:
            texts = self.extract_from_docx(file_path)
        elif extension in [".xlsx", ".xls"]:
            texts = self.extract_from_excel(file_path)
        elif extension in [".txt", ".md"]:
            texts = self.extract_from_txt(file_path)
        else:
            print(f"Tipo de archivo no soportado: {extension}")
            return chunks

        for text in texts:
            if text.strip():
                text_chunks = chunk_text(
                    text,
                    chunk_size=self.chunk_size,
                    overlap=self.chunk_overlap
                )
                for chunk in text_chunks:
                    chunks.append(DocumentChunk(
                        content=chunk,
                        source=path.name,
                        metadata={"file_type": extension}
                    ))

        return chunks

    def process_directory(self, directory: str, extensions: List[str] = None) -> List[DocumentChunk]:
        """Procesa todos los archivos en un directorio"""
        if extensions is None:
            extensions = [".pdf", ".docx", ".xlsx", ".txt", ".md"]

        all_chunks = []
        dir_path = Path(directory)

        if not dir_path.exists():
            print(f"Directorio no encontrado: {directory}")
            return all_chunks

        for ext in extensions:
            for file_path in dir_path.rglob(f"*{ext}"):
                print(f"Procesando: {file_path}")
                chunks = self.process_file(str(file_path))
                all_chunks.extend(chunks)

        return all_chunks

    def process_urls(self, urls: List[str]) -> List[DocumentChunk]:
        """Procesa una lista de URLs"""
        all_chunks = []

        for url in urls:
            print(f"Procesando URL: {url}")
            texts = self.extract_from_url(url)

            for text in texts:
                if text.strip():
                    text_chunks = chunk_text(
                        text,
                        chunk_size=self.chunk_size,
                        overlap=self.chunk_overlap
                    )
                    for chunk in text_chunks:
                        all_chunks.append(DocumentChunk(
                            content=chunk,
                            source=url,
                            metadata={"source_type": "url"}
                        ))

        return all_chunks


def main():
    import argparse

    parser = argparse.ArgumentParser(description="Procesar documentos para RAG")
    parser.add_argument("--input", "-i", required=True, help="Archivo, directorio o URL")
    parser.add_argument("--type", "-t", choices=["file", "directory", "url"], default="file")
    parser.add_argument("--output", "-o", help="Archivo de salida (JSON)")
    parser.add_argument("--supabase", action="store_true", help="Subir directamente a Supabase")

    args = parser.parse_args()

    processor = DocumentProcessor()

    if args.type == "file":
        chunks = processor.process_file(args.input)
    elif args.type == "directory":
        chunks = processor.process_directory(args.input)
    elif args.type == "url":
        chunks = processor.process_urls([args.input])
    else:
        print("Tipo no válido")
        return

    print(f"\nTotal chunks creados: {len(chunks)}")

    if args.output:
        output_data = [
            {
                "content": chunk.content,
                "source": chunk.source,
                "metadata": chunk.metadata
            }
            for chunk in chunks
        ]
        with open(args.output, "w", encoding="utf-8") as f:
            json.dump(output_data, f, ensure_ascii=False, indent=2)
        print(f"Guardado en: {args.output}")

    if args.supabase:
        from scripts.uploader import upload_to_supabase
        print("\nSubiendo a Supabase...")
        upload_to_supabase(chunks, processor.embedder)


if __name__ == "__main__":
    main()
