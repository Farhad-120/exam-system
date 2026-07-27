"use client";

import { useEffect, useState } from "react";

interface Props {
  onSelect: (questions: any[]) => void;
}

export default function RandomQuestionGenerator({ onSelect }: Props) {
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [count, setCount] = useState(10);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any[]>([]);
  const [warning, setWarning] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch("/api/admin/questions");
        const data = await res.json();

        if (data.success) {
          const unique = Array.from(
            new Set(data.questions.map((q: any) => q.category))
          ) as string[];
          setCategories(["All", ...unique]);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadCategories();
  }, []);

  async function generate() {
    setLoading(true);
    setWarning("");

    try {
      const res = await fetch("/api/admin/questions/random", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ category, difficulty, count }),
      });

      const data = await res.json();

      if (data.success) {
        setResult(data.questions);
        onSelect(data.questions);

        if (data.warning) {
          setWarning(data.warning);
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">

      <h2 className="text-xl font-bold">
        🎲 Random Question Generator
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div>
          <label className="block font-semibold mb-2 text-sm">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-2 text-sm">
            Difficulty
          </label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="All">All</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-2 text-sm">
            Number of Questions
          </label>
          <input
            type="number"
            min={1}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          />
        </div>

      </div>

      <button
        onClick={generate}
        disabled={loading}
        className="bg-purple-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
      >
        {loading ? "Generating..." : "🎲 Generate Random Questions"}
      </button>

      {warning && (
        <p className="text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm">
          ⚠️ {warning}
        </p>
      )}

      {result.length > 0 && (
        <div className="border rounded-lg overflow-auto max-h-72">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 sticky top-0">
              <tr>
                <th className="p-2 text-left">Question</th>
                <th className="p-2">Category</th>
                <th className="p-2">Difficulty</th>
              </tr>
            </thead>
            <tbody>
              {result.map((q) => (
                <tr key={q._id} className="border-t">
                  <td className="p-2">{q.question}</td>
                  <td className="p-2 text-center">{q.category}</td>
                  <td className="p-2 text-center">{q.difficulty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {result.length > 0 && (
        <p className="text-green-700 font-semibold">
          ✅ {result.length} Question বাছাই হয়েছে
        </p>
      )}

    </div>
  );
}