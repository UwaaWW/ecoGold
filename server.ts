import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 8080;

app.use(express.json());

// Gemini Setup
const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "EcoGold Server is running" });
});

app.post("/api/ai/tips", async (req, res) => {
  if (!ai) {
    return res.status(500).json({ error: "Gemini API Key not configured" });
  }

  const fallbackTips = [
    "Luar biasa! Kontribusi Anda membantu mengurangi penumpukan sampah di TPA dan menyelamatkan ekosistem lokal.",
    "Setiap kilogram sampah yang Anda pilah adalah langkah nyata menuju Indonesia yang lebih bersih dan hijau.",
    "Tahukah Anda? Mendaur ulang satu kaleng aluminium dapat menghemat energi yang cukup untuk menyalakan TV selama 3 jam!",
    "Terima kasih telah menjadi pahlawan bumi. Teruslah menginspirasi orang di sekitar Anda untuk mulai memilah sampah.",
    "Sampah yang Anda setor hari ini akan menjadi emas digital yang berharga untuk masa depan Anda dan planet kita."
  ];

  try {
    const { totalWasteKg } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Sebagai pakar lingkungan EcoGold, berikan saran singkat dan inspiratif untuk nasabah bank sampah yang telah menyetorkan total ${totalWasteKg}kg sampah. Jelaskan dampak positifnya bagi bumi dalam 2 kalimat bahasa Indonesia yang ramah.`,
    });
    
    res.json({ tips: response.text || fallbackTips[Math.floor(Math.random() * fallbackTips.length)] });
  } catch (error: any) {
    // Suppress logs for common 429 quota errors but still return fallback
    if (error?.status === 429 || error?.code === 429 || error?.message?.includes('429')) {
      const randomTip = fallbackTips[Math.floor(Math.random() * fallbackTips.length)];
      return res.json({ tips: randomTip });
    }
    
    console.error("AI Error:", error);
    const randomTip = fallbackTips[Math.floor(Math.random() * fallbackTips.length)];
    res.json({ tips: randomTip });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EcoGold running at http://localhost:${PORT}`);
  });
}

startServer();
