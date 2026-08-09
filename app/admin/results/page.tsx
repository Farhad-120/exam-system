"use client";

import { useEffect, useState } from "react";

export default function AdminResultsPage() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [gradeFilter, setGradeFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    async function loadResults() {
      try {
        const res = await fetch("/api/admin/results");
        const data = await res.json();

        if (data.success) {
          setResults(data.results);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadResults();
  }, []);

  // Unique Grades for Filter Dropdown
  const grades = [
    "All",
    ...Array.from(new Set(results.map((r) => r.grade))),
  ];

  // Apply Search + Filters
  const filtered = results.filter((r) => {
    const matchSearch =
      r.studentName?.toLowerCase().includes(search.toLowerCase()) ||
      r.examName?.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "All" || r.status === statusFilter;

    const matchGrade = gradeFilter === "All" || r.grade === gradeFilter;

    return matchSearch && matchStatus && matchGrade;
  });

  // Pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  function goToPage(page: number) {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  }

  // Summary Stats
  const totalResults = results.length;
  const passCount = results.filter((r) => r.status === "Pass").length;
  const failCount = results.filter((r) => r.status === "Fail").length;
  const passRate =
    totalResults > 0
      ? ((passCount / totalResults) * 100).toFixed(1)
      : "0";

  if (loading) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">Student Results</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Attempts</p>
          <p className="text-2xl font-bold">{totalResults}</p>
        </div>

        <div className="bg-green-50 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Passed</p>
          <p className="text-2xl font-bold text-green-600">
            {passCount}
          </p>
        </div>

        <div className="bg-red-50 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Failed</p>
          <p className="text-2xl font-bold text-red-600">
            {failCount}
          </p>
        </div>

        <div className="bg-blue-50 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Pass Rate</p>
          <p className="text-2xl font-bold text-blue-600">
            {passRate}%
          </p>
        </div>

      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <input
          placeholder="Search Student or Exam..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        />

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        >
          <option value="All">All Status</option>
          <option value="Pass">Pass</option>
          <option value="Fail">Fail</option>
        </select>

        <select
          value={gradeFilter}
          onChange={(e) => {
            setGradeFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        >
          {grades.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

      </div>

      {/* Table */}
      <div className="overflow-auto bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Student</th>
              <th>Exam</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>

            {paginated.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="p-6 text-center text-gray-500"
                >
                  No Results Found
                </td>
              </tr>
            )}

            {paginated.map((r) => (
              <tr key={r._id} className="border-t text-center">

                <td className="p-4 text-left">{r.studentName}</td>

                <td>{r.examName}</td>

                <td>
                  {r.correctAnswer} / {r.totalQuestion}
                </td>

                <td>{r.percentage}%</td>

                <td className="font-semibold">{r.grade}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      r.status === "Pass"
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>

                <td className="text-sm text-gray-500">
                  {new Date(r.createdAt).toLocaleDateString()}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Pagination */}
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