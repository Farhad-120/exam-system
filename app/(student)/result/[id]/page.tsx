"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ResultPage() {
  const params = useParams();
  const router = useRouter();
  const resultId = params?.id as string;

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadResult() {
      try {
        const res = await fetch(`/api/result/${resultId}`);
        const data = await res.json();

        if (data.success) {
          setResult(data.result);
        } else {
          alert(data.message);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    if (resultId) loadResult();
  }, [resultId]);

  if (loading) {
    return <div className="p-10 text-center">Loading Result...</div>;
  }

  if (!result) {
    return (
      <div className="p-10 text-center text-red-600">
        Result Not Found
      </div>
    );
  }

  const isPass = result.status === "Pass";

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div
          className={`p-8 text-center text-white ${
            isPass ? "bg-green-600" : "bg-red-600"
          }`}
        >
          <div className="text-6xl mb-3">
            {isPass ? "🎉" : "😔"}
          </div>
          <h1 className="text-3xl font-bold">
            {isPass ? "Congratulations!" : "Better Luck Next Time"}
          </h1>
          <p className="text-lg mt-1 opacity-90">
            {isPass ? "You Passed the Exam" : "You Did Not Pass"}
          </p>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              {result.examName}
            </h2>
            <p className="text-gray-500">
              Student: {result.studentName}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500">Total Questions</p>
              <p className="text-2xl font-bold">
                {result.totalQuestion}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500">Grade</p>
              <p className="text-2xl font-bold">{result.grade}</p>
            </div>

            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500">Correct</p>
              <p className="text-2xl font-bold text-green-600">
                {result.correctAnswer}
              </p>
            </div>

            <div className="bg-red-50 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500">Wrong</p>
              <p className="text-2xl font-bold text-red-600">
                {result.wrongAnswer}
              </p>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <p className="text-sm text-gray-500 mb-1">
              Marks: {result.marks} / {result.totalQuestion}
            </p>
            <p className="text-4xl font-bold text-blue-700">
              {result.percentage}%
            </p>
            <div className="w-full bg-blue-100 rounded-full h-3 mt-3">
              <div
                className={`h-3 rounded-full ${
                  isPass ? "bg-green-600" : "bg-red-600"
                }`}
                style={{ width: `${result.percentage}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Link
              href="/exam"
              className="flex-1 text-center bg-gray-200 text-gray-800 px-5 py-3 rounded-lg font-semibold hover:bg-gray-300"
            >
              Back to Exams
            </Link>

            {isPass && (
              <Link
                href={`/certificate/${result.certificateId}`}
                className="flex-1 text-center bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                🎓 View Certificate
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}