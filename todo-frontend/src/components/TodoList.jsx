import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete }) {
  if (!todos.length) {
    return (
      <div className="rounded-xl border bg-gray-50 p-4 text-center text-gray-500">
        Chưa có công việc nào. Hãy thêm việc đầu tiên!
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((t) => (
        <TodoItem
          key={t._id}
          todo={t}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
