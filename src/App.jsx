import { useState, useEffect } from "react";
import PollForm from "./components/PollForm";
import PollList from "./components/PollList";

function App() {
  const [options, setOptions] = useState(() => {
    const saved = localStorage.getItem("pollOptions");
    return saved ? JSON.parse(saved) : [];
  });

  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    localStorage.setItem("pollOptions", JSON.stringify(options));
  }, [options]);

  const addOption = (text) => {
    const newOption = {
      id: Date.now(),
      text,
      votes: 0,
    };
    setOptions([...options, newOption]);
  };

  const vote = (id) => {
    if (hasVoted) return;

    const updated = options.map((opt) =>
      opt.id === id ? { ...opt, votes: opt.votes + 1 } : opt
    );

    setOptions(updated);
    setHasVoted(true);
  };

  const resetVotes = () => {
    const reset = options.map((opt) => ({ ...opt, votes: 0 }));
    setOptions(reset);
    setHasVoted(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-4">
        Voting Poll App
      </h1>

      <PollForm addOption={addOption} />
      <PollList options={options} vote={vote} hasVoted={hasVoted} />

      <button
        onClick={resetVotes}
        className="bg-red-500 text-white px-4 py-2 mt-4 rounded"
      >
        Reset Votes
      </button>
    </div>
  );
}

export default App;
