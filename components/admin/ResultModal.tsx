"use client";

import Link from "next/link";

interface Props {
  open: boolean;
  onClose: () => void;
  result: any;
}

export default function ResultModal({
  open,
  onClose,
  result,
}: Props) {
  if (!open || !result) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Result Details
          </h2>

          <button
            onClick={onClose}
            className="text-red-600 font-bold text-xl"
          >
            ✕
          </button>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <p><b>Student :</b> {result.studentName}</p>
            <p><b>Exam :</b> {result.examName}</p>
            <p><b>Grade :</b> {result.grade}</p>
          </div>

          <div>
            <p><b>Total Question :</b> {result.totalQuestion}</p>
            <p><b>Correct :</b> {result.correctAnswer}</p>
            <p><b>Wrong :</b> {result.wrongAnswer}</p>
          </div>

        </div>

        <div className="mt-8 rounded-lg bg-gray-100 p-5">

          <h3 className="font-bold mb-3">
            Score Summary
          </h3>

          <p>Marks : {result.marks}</p>

          <p>Percentage : {result.percentage}%</p>

        </div>

        <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={() => window.print()}
            className="bg-blue-600 text-white px-5 py-2 rounded"
          >
            Print
          </button>

          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-5 py-2 rounded"
          >
            Close
          </button>

        </div>
            <Link
            href={`/certificate/${result._id}`}
            className="bg-green-600 text-white px-5 py-2 rounded"
            >
            Certificate
            </Link>
      </div>

    </div>
  );
}