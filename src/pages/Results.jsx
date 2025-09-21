import { useState } from "react";

export default function Results() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    if (code === "12345") {
      setResult("✔️ النتيجة: التحاليل طبيعية");
    } else {
      setResult("❌ لم يتم العثور على نتيجة لهذا الكود");
    }
  };

  return (
    <div className="max-w-xl mx-auto text-center">
      <h1 className="text-2xl font-bold mb-6 text-blue-700">الاستعلام عن النتائج</h1>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <input
          type="text"
          placeholder="ادخل كود التحليل"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="p-3 border rounded w-full sm:w-2/3"
        />
        <button
          onClick={handleSearch}
          className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition"
        >
          بحث
        </button>
      </div>
      {result && <p className="mt-6 text-lg text-gray-700">{result}</p>}
    </div>
  );
}
