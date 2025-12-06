import { useState } from "react";

function TodoForm({ setTasks }) {
  const [text, setText] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);

    setText("");
  };

  return (
    <form onSubmit={addTask} className="flex gap-3 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="✨ Add a new task..."
        className="flex-1 px-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
      />
      <button
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold shadow-lg hover:brightness-110 transition-all"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
