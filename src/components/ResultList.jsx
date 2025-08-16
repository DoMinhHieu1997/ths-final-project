import ResultCard from "./ResultCard";

export default function ResultList({ data }) {
  if (data.length === 0)
    return <p className="text-gray-500 text-center">Không có kết quả phù hợp.</p>;

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <ResultCard key={index} topic={item} />
      ))}
    </div>
  );
}
