# Uplift — Mental Health Motivation App

A warm, content-first web app for daily motivation and support.

## Structure

```
figmental/
├── frontend/     React + Vite (deployed on Vercel)
├── backend/      Node.js + Express REST API (deployed on Vercel/AWS)
├── chatbot/      FastAPI Python RAG service (deployed on AWS Lambda/EC2)
└── supabase/     SQL migrations + schema
```

## Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- Supabase project
- AWS account (S3 + Lambda/EC2)

### 1. Supabase Setup
Run migrations in `supabase/migrations/` in order via the Supabase SQL editor.

### 2. Backend
```bash
cd backend
cp .env.example .env   # fill in values
npm install
npm run dev
```

### 3. Chatbot
```bash
cd chatbot
cp .env.example .env   # fill in values
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 4. Frontend
```bash
cd frontend
cp .env.example .env   # fill in values
npm install
npm run dev
```

## Environment Variables

See `.env.example` in each package.
