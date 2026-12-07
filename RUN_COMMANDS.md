# CogniDocs AI — Project Start Commands

> Run all commands from the project root (`d:\Projects\cognidocs-ai-main`) in separate PowerShell terminals.

---

## 1. Required: Start the Main Application (Backend + Web UI)

```powershell
cd document-edi2
.\venv\Scripts\activate
python main.py
```

### URLs
- **Landing Page**: `http://localhost:8000/`
- **Main Dashboard**: `http://localhost:8000/app`
- **Login Page**: `http://localhost:8000/login`

---

## 2. Optional: Start Redis & Celery Worker (for `/upload-async`)

> Make sure **Docker Desktop** is running before starting Redis.

### Terminal 2 — Start Redis
```powershell
cd document-edi2
docker-compose up -d
```

### Terminal 3 — Start Celery Worker
```powershell
cd document-edi2
.\venv\Scripts\activate
celery -A workers.celery_app worker --loglevel=info --pool=solo
```

---

## 3. Optional: Start Frontend Dev Server (Vite)

> Only needed for frontend development. Keep `python main.py` running so Vite can proxy `/static` and API requests to port `8000`.

### Terminal 4 — Start Vite
```powershell
cd document-edi2\frontend
npm run dev
```

- **Vite Dev URL**: `http://localhost:5173`
