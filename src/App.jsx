import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), 
      text,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) => 
      prevTodos.map((todo) => 
        todo.id === id ? {...todo, completed: !todo.completed} : todo
      )
    );
  };

 const deleteTodo = (id) => {
  const confirmDelete = window.confirm("Yakin ingin menghapus list ini?");
  if (!confirmDelete) return;

  setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
};


  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="app-container">
      <header style={{ textAlign: "center", padding: "1rem 0" }}>
        <h1 className="app-title">Todo App</h1>
      </header>

      <main className="main-content">
        <TodoForm onAddTodo={addTodo} />
        <TodoFilter currentFilter={filter} onChangeFilter={setFilter} />
        <TodoList 
        todos={filteredTodos} 
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        />

        <section className="placeholder-card">
          <p>List saat ini: {todos.length}</p>
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>{todo.text}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
