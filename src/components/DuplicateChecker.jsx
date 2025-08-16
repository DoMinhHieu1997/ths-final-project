import { useState } from "react";
import ResultCard from "./ResultCard";

export default function DuplicateChecker() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [similarity, setSimilarity] = useState(null);

  const handleCheck = async () => {
    // Giả lập logic kiểm tra trùng lặp
    const mockResult = [
      {
        title: "Phân tích dữ liệu học máy ứng dụng trong y tế",
        description: "Nghiên cứu sử dụng học máy để phân tích bệnh lý",
        field: "AI",
        supervisor: "TS. Hoàng Văn C",
      },
    ];

    const fakeScore = input.toLowerCase().includes("học máy") ? 82 : 15;

    setSimilarity(fakeScore);
    setResults(fakeScore > 50 ? mockResult : []);
  };

  return (
    <div>
      <textarea
        rows="3"
        className="w-full p-3 border rounded-lg mb-3"
        placeholder="Nhập tên đề tài bạn muốn kiểm tra trùng lặp..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        onClick={handleCheck}
        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
      >
        Kiểm tra
      </button>

      {similarity !== null && (
        <div className="mt-4">
          <p className="text-gray-700">
            ✅ Mức độ tương đồng:{" "}
            <span className="font-bold text-blue-600">{similarity}%</span>
          </p>

          {results.length > 0 ? (
            <div className="mt-2 space-y-3">
              <p className="text-sm text-gray-600">
                🔎 Có thể trùng với các đề tài sau:
              </p>
              {results.map((item, index) => (
                <ResultCard key={index} topic={item} />
              ))}
            </div>
          ) : (
            <p className="text-green-600 mt-2">✔️ Không phát hiện trùng lặp!</p>
          )}
        </div>
      )}
    </div>
  );
}
