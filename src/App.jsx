import { useState } from "react";
import TabSelector from "./components/TabSelector";
import SearchBox from "./components/SearchBox";
import ResultList from "./components/ResultList";
import DuplicateChecker from "./components/DuplicateChecker";

export default function App() {
  const [activeTab, setActiveTab] = useState("search");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const mockSearch = async (query) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1000));
    const mockData = [
      {
        title: "Ứng dụng học máy trong phân loại văn bản",
        description: "Nghiên cứu các mô hình ML để phân loại đề tài theo chủ đề.",
        field: "Học máy",
        supervisor: "TS. Nguyễn Văn A",
      },
    ];
    const filtered = query.toLowerCase().includes("học máy") ? mockData : [];
    setResults(filtered);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Hệ thống hỗ trợ tra cứu & kiểm tra trùng lặp đề tài
      </h1>
      <TabSelector activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "search" && (
        <>
          <SearchBox onSearch={mockSearch} />
          {loading ? (
            <p className="text-center text-gray-400">Đang tìm kiếm...</p>
          ) : (
            <ResultList data={results} />
          )}
        </>
      )}

      {activeTab === "duplicate" && <DuplicateChecker />}
    </div>
  );
}
