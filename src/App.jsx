import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async () => {
    if (!title.trim()) return;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, completed: false }),
    });

    const newTodo = await res.json();
    setTodos([...todos, newTodo]);
    setTitle("");
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div className="app">
      {/* <header className="app-header">
        <h1 className="app-logo">TodoApplication</h1>
      </header> */}
      <h2>📝 Todo App</h2>

      <div className="input-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What do you need to do?"
        />
        <button onClick={addTodo} disabled={!title.trim()}>
          Add
        </button>
      </div>

      {todos.length === 0 && (
        <p style={{ textAlign: "center", marginTop: 20 }}>
          No todos yet. Add one 👆
        </p>
      )}

     <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <div className="todo-left">
            <input type="checkbox" checked={todo.completed} readOnly />

            <span
              className={`todo-title ${
                todo.completed ? "completed" : ""
              }`}
            >
              {todo.title}
            </span>
          </div>

          <button
            className="delete-btn"
            onClick={() => deleteTodo(todo.id)}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>

    {/* Watermark */}
    <a
      href="https://linkedin.com/in/amitpaikra"
      target="_blank"
      rel="noopener noreferrer"
      className="watermark"
    >
      🔗 Amit Paikra
    </a>


    </div>
  );
}

export default App;
