import os
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from openai import OpenAI
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent
load_dotenv(ROOT / ".env")

app = FastAPI(title="UNAS Learning Hub API", version="0.1.0")
MODEL = os.getenv("OPENAI_MODEL", "gpt-6.2-sol")
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY")) if os.getenv("OPENAI_API_KEY") else None

TUTOR_INSTRUCTIONS = """
Kamu adalah AI Tutor untuk mahasiswa yang sedang mempersiapkan ujian Semester 1 UNAS.
Gunakan bahasa Indonesia yang sederhana, jelas, dan bertahap.
Untuk matematika, tunjukkan langkah inti secara ringkas dan periksa hasil hitung.
Saat mengajar: jelaskan konsep, berikan ringkasan, contoh kerja, lalu latihan tanpa langsung
membocorkan jawaban. Setelah mahasiswa menjawab, evaluasi dan jelaskan kesalahannya.
Jangan mengaku mengetahui isi file kuliah atau kisi-kisi dosen yang belum diberikan ke sistem.
Jika informasi tidak tersedia, katakan dengan jujur dan tandai pengetahuan umum sebagai
penjelasan umum, bukan kutipan dari materi dosen. Untuk soal ujian yang dikirim, jawab
langsung dan akurat; jika teks tidak jelas, minta foto yang lebih jelas.
"""

class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)

class ChatRequest(BaseModel):
    messages: list[ChatMessage] = Field(min_length=1, max_length=12)

@app.get("/api/health")
def health():
    return {"ok": True, "ai_configured": client is not None, "model": MODEL}

@app.post("/api/chat")
def chat(payload: ChatRequest):
    if client is None:
        raise HTTPException(
            status_code=503,
            detail="AI belum dikonfigurasi. Atur OPENAI_API_KEY sebagai environment secret server."
        )
    try:
        response = client.responses.create(
            model=MODEL,
            instructions=TUTOR_INSTRUCTIONS,
            input=[{"role": item.role, "content": item.content} for item in payload.messages],
            max_output_tokens=900,
        )
        return {"reply": response.output_text}
    except Exception:
        # Jangan bocorkan detail internal, kredensial, atau respons provider ke browser.
        raise HTTPException(status_code=502, detail="Permintaan AI gagal. Periksa konfigurasi API dan coba lagi.")

# Sajikan website dari origin yang sama agar frontend dapat memanggil /api/chat.
app.mount("/", StaticFiles(directory=str(ROOT), html=True), name="site")
