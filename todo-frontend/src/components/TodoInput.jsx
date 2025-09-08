import { useState } from "react";

export default function TodoInput({ onAdd, loading }) {
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    onAdd(v);
    setText("");
  };

  return (
    <form onSubmit={submit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập công việc..."
        className="flex-1 rounded-xl border p-2 focus:outline-none focus:ring"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl px-4 py-2 bg-blue-600 text-white disabled:opacity-60"
      >
        Thêm
      </button>
    </form>
  );
}
