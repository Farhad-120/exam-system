"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  async function loadQuestions() {
    try {
      const res = await fetch("/api/admin/questions");
      const data = await res.json();

      if (data.success) {
        setQuestions(data.questions);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  async function deleteQuestion(id: string) {
    const ok = confirm(
      "Are you sure you want to delete this question?"
    );

    if (!ok) return;

    try {
      const res = await fetch(
        `/api/admin/questions/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        alert("Question Deleted Successfully");
        loadQuestions();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // Unique Categories for Filter Dropdown
  const categories = [
    "All",
    ...Array.from(
      new Set(questions.map((q) => q.category))
    ),
  ];

  // Apply Search + Filters
  const filtered = questions.filter((q) => {
    const matchSearch = q.question
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      categoryFilter === "All" ||
      q.category === categoryFilter;

    const matchDifficulty =
      difficultyFilter === "All" ||
      q.difficulty === difficultyFilter;

    return matchSearch && matchCategory && matchDifficulty;
  });

  // Pagination Logic
  const totalPages = Math.ceil(
    filtered.length / itemsPerPage
  );

  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  function goToPage(page: number) {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <h1 className="text-3xl font-bold">
          Question Bank
        </h1>
        <Link
          href="/admin/questions/import"
          className="bg-green-600 text-white px-5 py-3 rounded-lg"
        >
          📥 Bulk Import
        </Link>
        <Link
          href="/admin/questions/add"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          + Add Question
        </Link>

      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <input
          placeholder="Search Question..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        />

        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => {
            setDifficultyFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

      </div>

      {/* Table */}
      <div className="overflow-auto bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Question</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th>Correct Answer</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {paginated.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="p-6 text-center text-gray-500"
                >
                  No Questions Found
                </td>
              </tr>
            )}

            {paginated.map((q) => (
              <tr
                key={q._id}
                className="border-t text-center"
              >
                <td className="p-4 text-left max-w-md">
                  {q.question}
                </td>

                <td>{q.category}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      q.difficulty === "Easy"
                        ? "bg-green-600"
                        : q.difficulty === "Medium"
                        ? "bg-yellow-500"
                        : "bg-red-600"
                    }`}
                  >
                    {q.difficulty}
                  </span>
                </td>

                <td>
                  {q.options?.[q.answer]
                    ? `${String.fromCharCode(65 + q.answer)} — ${q.options[q.answer]}`
                    : "-"}
                </td>

                <td className="space-x-2">

                  <Link
                    href={`/admin/questions/edit/${q._id}`}
                    className="bg-blue-600 text-white px-3 py-2 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() =>
                      deleteQuestion(q._id)
                    }
                    className="bg-red-600 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">

          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border rounded-lg disabled:opacity-40"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`px-4 py-2 border rounded-lg ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : ""
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border rounded-lg disabled:opacity-40"
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
}