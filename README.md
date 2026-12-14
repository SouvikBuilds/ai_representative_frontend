# Souvik.ai — Frontend

Dark, responsive React frontend for the AI representative backend in `../backend`.

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:8000
npm run dev            # http://localhost:5173 (matches backend ORIGIN)
```

Stack: Vite · React 19 · Tailwind CSS v4 · Framer Motion · lucide-react.
Chat talks to `POST /api/v1/chat` and reads `data.response.choices[0].message.content`.
Page content lives in `src/data/profile.js` (mirrors `backend/src/*.md`).
# ai_representative_frontend
