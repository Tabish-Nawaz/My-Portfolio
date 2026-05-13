import { useState } from "react";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  function handleAddOrUpdate() {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = input;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, input]);
    }

    setInput("");
  }

  function handleEdit(index) {
    setInput(todos[index]);
    setEditIndex(index);
  }

  function handleDelete(index) {
    const filtered = todos.filter((_, i) => i !== index);
    setTodos(filtered);
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4">

      <h1 className="text-4xl font-extrabold mb-6 tracking-wide text-cyan-400 drop-shadow-lg">
        Classic Todo Project
      </h1>

      {/* Input Section */}
      <div className="flex flex-col sm:flex-row gap-3 items-center bg-slate-800/60 p-4 rounded-2xl shadow-lg border border-slate-700">

        <input
          className="w-64 sm:w-80 px-4 py-2 rounded-xl bg-slate-900 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-cyan-500 transition"
          type="text"
          placeholder="Add your todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          className={`px-5 py-2 rounded-xl font-semibold transition shadow-md
          ${editIndex !== null
            ? "bg-yellow-500 hover:bg-yellow-600 text-black"
            : "bg-cyan-500 hover:bg-cyan-600 text-black"
          }`}
          onClick={handleAddOrUpdate}
        >
          {editIndex !== null ? "Update" : "Add Todo"}
        </button>
      </div>

      {/* List */}
      <div className="w-full max-w-md mt-6">
        <ul className="space-y-3">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-slate-800/70 p-3 rounded-xl border border-slate-700 shadow hover:scale-[1.02] transition"
            >
              <span className="text-slate-200">{todo}</span>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="px-2 py-1 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm transition"
                >
                  📑
                </button>

                <button
                  onClick={() => handleDelete(index)}
                  className="px-2 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm transition"
                >
                  🧺
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default Todo;