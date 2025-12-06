import TodoItem from "./TodoItem";

function TodoList({ tasks, setTasks, filter }) {
  const filteredTasks =
    filter === "active"
      ? tasks.filter((t) => !t.completed)
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks;

  if (filteredTasks.length === 0)
    return (
      <p className="text-center text-gray-500 mt-8 text-lg">
        ✨ No tasks yet. Add one!
      </p>
    );

  return (
    <div className="space-y-3 animate-fadeIn">
      {filteredTasks.map((task) => (
        <TodoItem key={task.id} task={task} setTasks={setTasks} />
      ))}
    </div>
  );
}

export default TodoList;
