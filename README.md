FastAPI × React — Todo (Live Coding Challenge)

A tiny full-stack Todo app built during a timed assessment to demonstrate practical skills with Python (FastAPI) and React (Vite).
CRUD API with in-memory store, CORS enabled, React hooks UI, and Postman/Swagger testing.

Tech stack

Backend: FastAPI, Uvicorn, Pydantic

Frontend: React (Vite)

Tooling: Postman/Swagger UI, npm, Python venv

Project structure
live-challenge/
├─ backend/
│  ├─ main.py
│  ├─ requirements.txt
│  └─ .venv/                # local virtualenv (not committed)
└─ frontend/
   ├─ src/
   │  ├─ App.jsx
   │  └─ main.jsx
   ├─ index.html
   ├─ package.json
   ├─ vite.config.js
   └─ node_modules/         # installed by npm

Quick start
1) Backend (FastAPI)
cd backend
# create & activate venv
python -m venv .venv
# Windows (PowerShell)
.\.venv\Scripts\Activate.ps1
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt   # or: pip install fastapi uvicorn
uvicorn main:app --reload --port 8000


Health: http://127.0.0.1:8000/ → {"ok": true}

Docs: http://127.0.0.1:8000/docs

2) Frontend (React)
cd ../frontend
npm install
npm run dev


Open the URL Vite prints (usually http://localhost:5173).

If your browser can’t reach the API from localhost, set the frontend base URL to http://127.0.0.1:8000 (already used in App.jsx).

API overview

Base URL: http://127.0.0.1:8000

Method	Path	Body (JSON)	Response
GET	/todos	—	Todo[]
POST	/todos	{ "text": string, "done": false }	Todo (201)
PUT	/todos/{id}	{ "text": string, "done": boolean }	Todo
DELETE	/todos/{id}	—	204 No Content

Todo:

{ "id": 1, "text": "First task", "done": false }


CORS is enabled for development (*) in main.py.

Testing
Swagger

Open http://127.0.0.1:8000/docs and try the endpoints (GET/POST/PUT/DELETE).

cURL
curl -X POST http://127.0.0.1:8000/todos \
  -H "Content-Type: application/json" \
  -d '{ "text": "Buy milk", "done": false }'

curl http://127.0.0.1:8000/todos

Postman

Import a collection and set base_url = http://127.0.0.1:8000.
Sequence: Create Todo → Get Todos → Update Todo → Delete Todo.

Notes & choices

In-memory DB for speed during the assessment; easy to swap for SQLite/Postgres.

Pydantic models validate input/output.

React hooks with simple state updates and error handling.

CORS wide-open for local dev; restrict in production.

Troubleshooting

Blank page on Vite → ensure index.html loads /src/main.jsx; check vite.config.js exports defineConfig({ plugins: [react()] }).

vite not recognized → npm install (and ensure dev script is "vite").

PowerShell cannot run Activate.ps1 →
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned.

Different ports → update API in frontend/src/App.jsx accordingly.

Future improvements

Persist todos in SQLite with SQLAlchemy.

Add filters (All/Active/Done) + remaining count.

Unit tests (pytest) & component tests (Vitest/RTL).

Dockerfile + docker-compose for one-command run.
