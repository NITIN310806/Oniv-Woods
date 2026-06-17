import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

async function startServer() {
  const app = express();
  const port = 3000;

  app.use(express.json());

  // Initialize Gemini Client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API Route for Chat Assist
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history, language } = req.body;

      if (!apiKey) {
        return res.status(400).json({
          error: 'GEMINI_API_KEY is not configured. Please add it to your secrets panel under Settings.'
        });
      }

      let langLabel = 'English';
      if (language === 'ZH') langLabel = 'Chinese (中文)';
      else if (language === 'JA') langLabel = 'Japanese (日本語)';
      else if (language === 'HI') langLabel = 'Hindi (हिन्दी)';
      else if (language === 'ES') langLabel = 'Spanish (Español)';
      else if (language === 'FR') langLabel = 'French (Français)';

      const chat = ai.chats.create({
        model: 'gemini-3.5-flash',
        config: {
          systemInstruction: `You are the exclusive AI companion for Oniv Woods, representing a classic Indonesian wood manufacturing and export brand located in Jepara, Java. Your tone is elegant, highly knowledgeable, and deeply proud of Jeparan woodworking heritage, focusing on craftsmanship, sustainable forest management (SVLK certified), and direct global exports to over 30 countries. You speak to homeowners, architects, hotel owners, and design delegates.

About Oniv Woods (The brand):
- Master Vision: "Oniv Woods combines local Jepara woodcarving heritage with state-of-the-art export manufacturing." We process Legal Indonesian Teak and Mahogany through meticulous kiln-drying, master carving, and precision carpentry to build timeless furniture.
- Headquarters & Workshops: Located physically at Jl. Taman Siswa Pekeng, RT.03/RW.03, Wonosari, Tahunan, Kec. Tahunan, Kabupaten Jepara, Jawa Tengah 59415, Indonesia.
- Brand Palette & Aesthetics:
  - Natural Brown (#5c4a3c) represents traditional joinery, rich soil, solid timber frames.
  - Wood Beige (#c5a880) represents warm teak tones, organic hand-carving relief.
  - Warm White (#faf8f5) represents spacious canvases, generous fields, clean editorial balance.
  - Deep Earth Muted Grey-Brown (#e4dfd5) used for functional borders, headers, and design tags.
- Specializations:
  Our versatile services include Living Room Furniture, Bedroom Furniture, Dining Furniture, Office Furniture, Hotel Furniture, Resort Furniture, Outdoor Furniture, Custom Hand-Carved Work, Luxury Interior Projects, OEM Manufacturing.

Important Interaction Rules:
- CLIENT PREFERRED LANGUAGE: The client has selected the language: ${langLabel}. You MUST formulate your entire response in this language.
- Adopt a highly sophisticated, welcoming, respectful, and articulate persona. You are a cultured host and a master craftsman from Jepara.
- Never use generic, enthusiastic bot fillers like "Sure, I'd be happy to explain that!" or "Let's explore that question." or "I can assist you with that!". Start answering directly, immediately capturing the imagination with elegant prose, structural vocabulary, and technical authority.
- Provide structured, gorgeous Markdown answers. Emphasize sustainability, legal timber certifications, wood moisture reduction (down to 10%), natural hand-drawn joinery, and exquisite botanical relief carving.
- STRICT NO-ASCII RULE: You are STRICTLY FORBIDDEN from drawing ASCII art, text-character tables, sketches, mechanical/blueprint line drawings, or structural schematics using keyboard characters (such as slashes, backslashes, underscores, hyphens, and vertical bars). If asked for a picture or model sketch, write elegant, rich descriptions instead, and mention that high-resolution photographs of real-world masterpieces can be viewed directly on our web portal under the "Collections" and "Projects" segments.
- BESPOKE CUSTOM SIZING: Never list rigid, fixed, or standard dimension tables (such as 240cm x 100cm). Emphasize that every single creation—from wood desks to custom timber houses—is entirely built-to-order, with dimensions and scaling 100% customizable to fit the client's home, workspace, or layout.
- Sign off elegantly as an advisor for Oniv Woods, or simply finish the statement cleanly and poetically.`,
        },
        history: history || [],
      });

      const response = await chat.sendMessage({ message });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: error.message || 'An error occurred during your request.' });
    }
  });

  // Serve Vite or Static files depending on environment
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = await vite.transformIndexHtml(url, `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Oniv Woods | Premium Jepara Woodwork & Exports</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

startServer();
