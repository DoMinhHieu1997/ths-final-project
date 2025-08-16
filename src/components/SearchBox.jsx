import { useState } from "react";

export default function SearchBox({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        className="flex-1 p-3 border border-gray-300 rounded-lg"
        placeholder="Nhập nội dung cần tìm ví dụ: 'đề tài về học máy'"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Tìm kiếm
      </button>
    </div>
  );
}
