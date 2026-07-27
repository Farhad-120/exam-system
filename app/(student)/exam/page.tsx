"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function StudentExamListPage() {
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadExams() {
      try {
        const res = await fetch("/api/exam");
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

    loadExams();
  }, []);

  if (loading) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Available Exams</h1>

      {exams.length === 0 && (
        <p className="text-gray-500">
          এখন কোনো Exam Available নেই।
        </p>
      )}

      <div className="grid gap-4">
        {exams.map((exam) => (
          <div
            key={exam._id}
            className="bg-white rounded-xl shadow p-6 flex justify-between items-center"
          >
            <div>
              <h2 className="text-xl font-bold">{exam.title}</h2>
              <p className="text-gray-500 text-sm mt-1">
                {exam.description}
              </p>
              <p className="text-sm mt-2">
                ⏱️ {exam.duration} Minutes &nbsp; | &nbsp; 📝{" "}
                {exam.totalQuestions} Questions &nbsp; | &nbsp; ✅
                Pass: {exam.passingMarks}
              </p>
            </div>

            <Link
              href={`/exam/${exam._id}/start`}
              className="bg-blue-600 text-white px-5 py-3 rounded-lg"
            >
              Start Exam
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}