function PollOption({ option, vote, hasVoted, totalVotes }) {
  const percentage =
    totalVotes === 0 ? 0 : Math.round((option.votes / totalVotes) * 100);

  return (
    <div className="bg-white p-3 mb-3 rounded shadow">
      <h3 className="font-semibold">{option.text}</h3>

      <div className="w-full bg-gray-200 h-3 rounded my-2">
        <div
          className="bg-green-500 h-3 rounded"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <p>{option.votes} votes ({percentage}%)</p>

      <button
        onClick={() => vote(option.id)}
        disabled={hasVoted}
        className={`mt-2 px-3 py-1 text-white rounded ${
          hasVoted ? "bg-gray-400" : "bg-green-500"
        }`}
      >
        Vote
      </button>
    </div>
  );
}

export default PollOption;