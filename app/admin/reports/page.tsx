"use client";

import { useEffect, useState } from "react";

export default function AdminReportsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReports() {
      try {
        const res = await fetch("/api/admin/reports");
        const json = await res.json();

        if (json.success) {
          setData(json);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadReports();
  }, []);

  if (loading) {
    return <div className="p-10">Loading Reports...</div>;
  }

  if (!data) {
    return (
      <div className="p-10 text-red-600">
        Failed to load reports.
      </div>
    );
  }

  const { summary, examSummary, gradeDistribution } = data;

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">Reports & Analytics</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Students</p>
          <p className="text-2xl font-bold">{summary.totalStudents}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Questions</p>
          <p className="text-2xl font-bold">{summary.totalQuestions}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Attempts</p>
          <p className="text-2xl font-bold">{summary.totalAttempts}</p>
        </div>

        <div className="bg-blue-50 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Avg. Score</p>
          <p className="text-2xl font-bold text-blue-600">
            {summary.avgPercentage}%
          </p>
        </div>

        <div className="bg-green-50 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Passed</p>
          <p className="text-2xl font-bold text-green-600">
            {summary.passCount}
          </p>
        </div>

        <div className="bg-red-50 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Failed</p>
          <p className="text-2xl font-bold text-red-600">
            {summary.failCount}
          </p>
        </div>

        <div className="bg-purple-50 p-5 rounded-xl shadow col-span-2">
          <p className="text-gray-500 text-sm">Pass Rate</p>
          <p className="text-2xl font-bold text-purple-600">
            {summary.passRate}%
          </p>
          <div className="w-full bg-purple-100 rounded-full h-2 mt-2">
            <div
              className="bg-purple-600 h-2 rounded-full"
              style={{ width: `${summary.passRate}%` }}
            />
          </div>
        </div>

      </div>

      {/* Exam-wise Summary */}
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Exam-wise Performance</h2>
        </div>

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Exam</th>
              <th>Attempts</th>
              <th>Passed</th>
              <th>Failed</th>
              <th>Avg. Score</th>
            </tr>
          </thead>

          <tbody>

            {examSummary.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="p-6 text-center text-gray-500"
                >
                  No exam data available
                </td>
              </tr>
            )}

            {examSummary.map((e: any) => (
              <tr key={e.examName} className="border-t text-center">
                <td className="p-4 text-left">{e.examName}</td>
                <td>{e.attempts}</td>
                <td className="text-green-600 font-semibold">
                  {e.passCount}
                </td>
                <td className="text-red-600 font-semibold">
                  {e.failCount}
                </td>
                <td>{e.avgPercentage}%</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Grade Distribution */}
      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-bold mb-4">Grade Distribution</h2>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">

          {gradeDistribution.length === 0 && (
            <p className="text-gray-500 col-span-6 text-center">
              No data available
            </p>
          )}

          {gradeDistribution.map((g: any) => (
            <div
              key={g.grade}
              className="text-center bg-gray-50 rounded-lg p-4"
            >
              <p className="text-2xl font-bold text-slate-800">
                {g.grade}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {g.count} student{g.count !== 1 ? "s" : ""}
              </p>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}