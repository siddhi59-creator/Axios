import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

/* ================= AXIOS CONFIG (OUTSIDE COMPONENTS) ================= */

const axiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

/* ================= API SERVICES ================= */

const getTodos = async () => {
  const response = await axiosInstance.get("/todos");
  return response.data;
};

const getTodoById = async (id) => {
  const response = await axiosInstance.get(`/todos/${id}`);
  return response.data;
};

/* ================= COMPONENTS ================= */

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch(() => setError("Failed to load todos"));
  }, []);

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Todo List</h1>

      {todos.slice(0, 20).map((todo) => (
        <div key={todo.id}>
          <Link to={`/todo/${todo.id}`}>
            <strong>{todo.title}</strong>
          </Link>
          <p>Status: {todo.completed ? "Completed" : "Pending"}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

function TodoDetails() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTodoById(id)
      .then(setTodo)
      .catch(() => setError("Failed to load todo"));
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!todo) return <p>Loading...</p>;

  return (
    <div>
      <h2>Todo Details</h2>
      <p><strong>ID:</strong> {todo.id}</p>
      <p><strong>Title:</strong> {todo.title}</p>
      <p><strong>Status:</strong> {todo.completed ? "Completed" : "Pending"}</p>

      <Link to="/">⬅ Back to List</Link>
    </div>
  );
}

/* ================= APP ================= */

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/todo/:id" element={<TodoDetails />} />
      </Routes>
    </Router>
  );
}
