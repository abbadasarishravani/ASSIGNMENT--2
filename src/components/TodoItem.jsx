import { useState } from "react";

function TodoItem({ task, setTasks }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  const toggleComplete = () => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = () => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  };

  const startEdit = () => {
    setDraft(task.text);
    setIsEditing(true);
  };

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, text: trimmed } : t))
    );
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(task.text);
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-white shadow-md hover:shadow-lg transition border border-gray-200">
      <div className="flex items-start sm:items-center gap-3 w-full">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={toggleComplete}
          className="w-5 h-5 accent-purple-600 cursor-pointer mt-1 sm:mt-0 shrink-0"
        />

        {isEditing ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border focus:ring-2 focus:ring-purple-400 focus:outline-none"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={saveEdit}
                className="px-3 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold hover:brightness-110 transition"
              >
                Save
              </button>
              <button
                onClick={cancelEdit}
                className="px-3 py-2 rounded-lg bg-gray-200 text-sm font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <span
            className={`text-lg break-words ${
              task.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.text}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={startEdit}
            className="px-3 py-2 rounded-lg bg-indigo-50 text-indigo-700 text-sm font-semibold hover:bg-indigo-100 transition"
          >
            Edit
          </button>
          <button
            onClick={deleteTask}
            className="px-3 py-2 rounded-lg bg-red-100 text-red-600 text-sm font-semibold hover:bg-red-200 transition"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoItem;

