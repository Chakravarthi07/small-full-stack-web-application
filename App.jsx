import { useEffect, useRef, useState } from "react";

const API = "http://127.0.0.1:8000"; // FastAPI server

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const fetchedOnce = useRef(false); // avoid double fetch in React StrictMode

  async function fetchTodos() {
    setLoading(true); setErr("");
    try {
      const r = await fetch(`${API}/todos`);
      if (!r.ok) throw new Error(`GET /todos failed: ${r.status}`);
      setTodos(await r.json());
    } catch (e) {
      setErr(String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (fetchedOnce.current) return; // prevents double-run in dev StrictMode
    fetchedOnce.current = true;
    fetchTodos();
  }, []);

  async function addTodo(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setErr("");
    try {
      const r = await fetch(`${API}/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value, done: false }),
      });
      if (!r.ok) throw new Error(`POST /todos failed: ${r.status}`);
      const created = await r.json();
      setTodos((t) => [...t, created]);
      setText("");
    } catch (e) {
      setErr(String(e));
    }
  }

  async function toggle(todo) {
    try {
      const r = await fetch(`${API}/todos/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: todo.text, done: !todo.done }),
      });
      if (!r.ok) throw new Error(`PUT /todos/${todo.id} failed: ${r.status}`);
      const updated = await r.json();
      setTodos((list) => list.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      setErr(String(e));
    }
  }

  async function remove(id) {
    try {
      const r = await fetch(`${API}/todos/${id}`, { method: "DELETE" });
      if (!(r.ok || r.status === 204)) throw new Error(`DELETE /todos/${id} failed: ${r.status}`);
      setTodos((list) => list.filter((t) => t.id !== id));
    } catch (e) {
      setErr(String(e));
    }
  }

  return (
    <div style={{ maxWidth: 680, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>FastAPI + React Todo</h1>

      <form onSubmit={addTodo} style={{ display: "flex", gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task…"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Add</button>
      </form>

      {loading && <p>Loading…</p>}
      {err && <p style={{ color: "crimson" }}>Error: {err}</p>}

      <ul style={{ listStyle: "none", padding: 0, marginTop: 16 }}>
        {todos.map((t) => (
          <li key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t)} />
            <span style={{ textDecoration: t.done ? "line-through" : "none", flex: 1 }}>{t.text}</span>
            <button onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
