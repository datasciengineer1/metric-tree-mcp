# Metric Trees MCP – v4

Agentic North Star → Metric Trees app with explainability, linting, RAG, and a cleaner UI.

## Run
### Backend
```
cd apps/api
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip setuptools wheel
pip install "fastapi>=0.111" "uvicorn[standard]>=0.30" "pydantic>=2.7" numpy scikit-learn qdrant-client "ollama>=0.3.0" fastmcp
uvicorn app.main:app --reload --port 8000
```
### Frontend
```
cd apps/web
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
npm run dev
```
