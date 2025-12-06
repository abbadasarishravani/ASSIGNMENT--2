import { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import Filters from "./Filters";

function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 rounded-2xl backdrop-blur-xl shadow-2xl bg-white/60 border border-white/20">

      <h1 className="text-4xl font-extrabold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        ✨ To-Do Manager
      </h1>

      <TodoForm setTasks={setTasks} />
      <Filters filter={filter} setFilter={setFilter} />

      <TodoList tasks={tasks} setTasks={setTasks} filter={filter} />
    </div>
  );
}

export default TodoApp;
