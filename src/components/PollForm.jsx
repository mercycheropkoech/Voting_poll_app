import { useState } from "react";

function PollForm({ addOption }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    addOption(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="border p-2 flex-1"
        placeholder="Enter poll option"
      />
      <button className="bg-blue-500 text-white px-4 py-2">
        Add
      </button>
    </form>
  );
}

export default PollForm;