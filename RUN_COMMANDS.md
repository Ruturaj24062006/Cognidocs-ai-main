# CogniDocs AI — Project Start Commands

> All commands below assume you are starting from the project root (`d:\Projects\cognidocs-ai-main`).

---

## 1. Start the Main Application (Backend + Web UI)

```powershell
cd document-edi2
.\venv\Scripts\activate
python main.py
```


- **App URL**: `http://localhost:8000`

---

## 2. Optional: Start Redis & Celery Worker (for `/upload-async`)

### Start Redis (Docker)
```powershell
cd document-edi2
docker-compose up -d
```

### Start Celery Worker (New Terminal)
```powershell
cd document-edi2
.\venv\Scripts\activate
celery -A workers.celery_app worker --loglevel=info --pool=solo
```

---

## 3. Optional: Start Frontend Dev Server (Vite)

```powershell
cd document-edi2\frontend
npm run dev
```
