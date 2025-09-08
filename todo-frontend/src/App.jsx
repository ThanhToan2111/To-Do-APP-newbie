import { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList"; // nếu có
import TodoItem from "./components/TodoItem"; // nếu có
import { TodoAPI } from "./lib/api";
export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    TodoAPI.list()
      .then((data) => {
        if (mounted) setTodos(data);
      })
      .catch((err) => setError(err?.message || "Lỗi tải dữ liệu"))
      .finally(() => setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  const addTodo = async (text) => {
    try {
      setLoading(true);
      const created = await TodoAPI.create(text);
      setTodos((prev) => [...prev, created]);
    } catch (e) {
      setError(e?.message || "Không thêm được công việc");
    } finally {
      setLoading(false);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const updated = await TodoAPI.toggle(id);
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (e) {
      setError(e?.message || "Không cập nhật được công việc");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await TodoAPI.remove(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (e) {
      setError(e?.message || "Không xóa được công việc");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h1 className="mb-4 text-center text-2xl font-bold">📝 To-Do App</h1>

        {error && (
          <div className="mb-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <TodoInput onAdd={addTodo} loading={loading} />

        {loading ? (
          <div className="rounded-xl border bg-gray-50 p-4 text-center">
            Đang tải...
          </div>
        ) : (
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        )}

        <div className="mt-4 text-xs text-gray-500">
          API: {import.meta.env.VITE_API_URL}/api/todos
        </div>
      </div>
    </div>
  );
}
