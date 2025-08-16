export default function ResultCard({ topic }) {
  return (
    <div className="p-4 border rounded-lg shadow-sm hover:shadow-md bg-white">
      <h2 className="text-xl font-semibold text-blue-700">{topic.title}</h2>
      <p className="text-sm text-gray-700 mt-1">{topic.description}</p>
      <div className="text-xs text-gray-500 mt-2">
        Ngành: {topic.field} | GVHD: {topic.supervisor}
      </div>
    </div>
  );
}
