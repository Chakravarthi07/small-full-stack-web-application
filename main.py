from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="FastAPI + React Todo")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # OK for demo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TodoIn(BaseModel):
    text: str
    done: bool = False

class Todo(TodoIn):
    id: int

_db: List[Todo] = []
_counter = 1

@app.get("/")
def health():
    return {"ok": True}

@app.get("/todos", response_model=List[Todo])
def list_todos():
    return _db

@app.post("/todos", response_model=Todo, status_code=201)
def create_todo(item: TodoIn):
    global _counter
    todo = Todo(id=_counter, **item.dict())
    _counter += 1
    _db.append(todo)
    return todo

@app.put("/todos/{todo_id}", response_model=Todo)
def update_todo(todo_id: int, item: TodoIn):
    for i, t in enumerate(_db):
        if t.id == todo_id:
            updated = Todo(id=todo_id, **item.dict())
            _db[i] = updated
            return updated
    raise HTTPException(404, "Not found")

@app.delete("/todos/{todo_id}", status_code=204)
def delete_todo(todo_id: int):
    global _db
    _db = [t for t in _db if t.id != todo_id]
