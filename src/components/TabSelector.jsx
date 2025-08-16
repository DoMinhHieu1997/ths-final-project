export default function TabSelector({ activeTab, setActiveTab }) {
  return (
    <div className="flex justify-center gap-4 mb-6">
      <button
        onClick={() => setActiveTab("search")}
        className={`px-4 py-2 rounded-lg font-semibold ${
          activeTab === "search"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        Tra cứu đề tài
      </button>
      <button
        onClick={() => setActiveTab("duplicate")}
        className={`px-4 py-2 rounded-lg font-semibold ${
          activeTab === "duplicate"
            ? "bg-red-600 text-white"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        Kiểm tra trùng lặp
      </button>
    </div>
  );
}
