# Veltrix Studio - AI Text-to-Video SaaS

A high-end, production-ready full-stack application built for text-to-video generation. 
Designed with a clean, Apple/Notion-inspired minimal aesthetic. Includes a token-based monetization system, multiple AI generation styles, and real-time generation previews.

## 📂 Folder Structure

```
veltrix-studio/
│
├── veltrix-frontend/         # React + Vite + Tailwind 
│   ├── public/
│   ├── src/
│   │   ├── components/       # Layout, Navbar, Player
│   │   ├── pages/            # Landing, Auth, Dashboard, Studio, Pricing
│   │   ├── styles/           # Tailwind entries
│   │   ├── ...
│   ├── .env                  # Frontend configuration
│   └── package.json
│
├── veltrix-backend/          # Node.js + Express (API Gateway)
│   ├── src/
│   │   ├── routes/           # /auth, /video, /tokens
│   │   ├── controllers/      # Orchestrates Python AI jobs via Redis
│   │   ├── services/         # S3 interaction, DB ops
│   │   ├── config/           # env and Redis loading
│   │   └── index.js          # Entrypoint
│   ├── .env                  # Secrets, Redis/DB URLs
│   └── package.json
│
└── ai-worker-pipeline/       # (Python Architecture - Stub)
    ├── model_diffusion/      # Stable Video Diffusion / Sora equivalent weights
    ├── scripts/
    │   ├── llm_prompter.py   # Expands short prompts via LLM
    │   ├── tts_engine.py     # Generates voiceovers (e.g. ElevenLabs/Bark)
    │   └── video_merger.py   # FFmpeg orchestration (Video + Audio)
    └── worker.py             # Listens to Redis Queue to trigger renders
```

## 🧠 AI Pipeline Service Structure

Veltrix relies on an asynchronous event-driven AI architecture to prevent HTTP timeouts.

1. **User Request (Node.js API)**: Frontend sends `{ prompt: "Cyberpunk city", style: "cinematic", duration: 10}`.
2. **Payment Gate (Node.js)**: Validates JWT, debits `20 tokens` from PostgreSQL.
3. **Queue (Redis)**: Pushes `{job_id, prompt, style}` to Redis `video_generation_queue`.
4. **Worker (Python `worker.py`)**:
   - `llm_prompter.py`: Uses GPT-4o-mini to expand user prompt to comprehensive visual directions.
   - `diffusion_engine.py`: Feeds expanded prompt into a Diffusion model (like Stable Video Diffusion) loaded on a GPU cluster to render frames.
   - `tts_engine.py`: Compiles the generated script into an audio file.
   - `video_merger.py`: Compiles frames via FFmpeg (`ffmpeg -r 24 -i frame_%04d.png -vcodec libx264 out.mp4`).
5. **Storage**: Video uploaded to AWS S3. 
6. **Delivery**: Job status updated in DB; WebSocket pings React frontend that video is ready.

## 🚀 Setup Instructions

### 1. Frontend Setup
```bash
cd veltrix-frontend
npm install
npm run dev
# The minimal, premium frontend will be running at http://localhost:5173
```

### 2. Backend API Setup (Mock Node server)
```bash
cd veltrix-backend
npm install
npm run dev
# Running on http://localhost:4000
```

### Next steps to production deployment:
1. Replace MongoDB/Redis mocked implementations in `veltrix-backend/src/routes` with actual instances using `mongoose` and `ioredis`.
2. Connect the Stripe webhook in `veltrix-backend/src/routes/token.js`.
3. Build the python rendering instance using `Celery` and load huggingface diffusers for video.
