"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ExamsPage() {
  const [exams, setExams] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadExams() {
    try {
      const res = await fetch("/api/admin/exams");
      const data = await res.json();

      if (data.success) {
        setExams(data.exams);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExams();
  }, []);

  async function deleteExam(id: string) {
    const ok = confirm(
      "Are you sure you want to delete this exam?"
    );

    if (!ok) return;

    try {
      const res = await fetch(
        `/api/admin/exams/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        alert("Exam Deleted Successfully");
        loadExams();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
    }
  }

  const filtered = exams.filter((exam) =>
    exam.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <h1 className="text-3xl font-bold">
          Exam Management
        </h1>

        <Link
          href="/admin/exams/create"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          + Create Exam
        </Link>

      </div>

      <input
        placeholder="Search Exam..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full border rounded-lg p-3"
      />

      <div className="overflow-auto bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4">
                Title
              </th>

              <th>Duration</th>

              <th>Questions</th>

              <th>Pass</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {filtered.map((exam) => (

              <tr
                key={exam._id}
                className="border-t text-center"
              >

                <td className="p-4">
                  {exam.title}
                </td>

                <td>
                  {exam.duration} Min
                </td>

                <td>
                  {exam.totalQuestions}
                </td>

                <td>
                  {exam.passingMarks}
                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-white ${
                      exam.status === "Published"
                        ? "bg-green-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {exam.status}
                  </span>

                </td>

                <td className="space-x-2">

                  <Link
                    href={`/admin/exams/edit/${exam._id}`}
                    className="bg-blue-600 text-white px-3 py-2 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() =>
                      deleteExam(exam._id)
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

    </div>
  );
}