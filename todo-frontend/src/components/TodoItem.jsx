export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between gap-2 rounded-xl border bg-gray-50 px-3 py-2">
      <button
        onClick={() => onToggle(todo._id)}
        className="text-left flex-1"
        title="Đánh dấu hoàn thành"
      >
        <span className={todo.completed ? "line-through text-gray-400" : ""}>
          {todo.text}
        </span>
      </button>
      <button
        onClick={() => onDelete(todo._id)}
        className="px-2 py-1 text-red-600 hover:text-red-800"
        title="Xóa"
      >
        ❌
      </button>
    </li>
  );
}
