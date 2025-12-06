function Filters({ filter, setFilter }) {
  const btn = "px-4 py-2 rounded-full font-medium transition";

  return (
    <div className="flex justify-center gap-3 mb-5">
      <button
        onClick={() => setFilter("all")}
        className={`${btn} ${
          filter === "all"
            ? "bg-blue-600 text-white shadow-md"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`${btn} ${
          filter === "active"
            ? "bg-purple-600 text-white shadow-md"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`${btn} ${
          filter === "completed"
            ? "bg-green-600 text-white shadow-md"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        Completed
      </button>
    </div>
  );
}

export default Filters;
