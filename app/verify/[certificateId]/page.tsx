"use client";

import { useEffect, useState } from "react";

export default function VerifyPage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const { certificateId } = await params;

      const res = await fetch(
        `/api/verify/${certificateId}`
      );

      const data = await res.json();

      if (data.success) {
        setResult(data.result);
      }
    }

    load();
  }, [params]);

  if (!result) {
    return (
      <div className="flex items-center justify-center h-screen">
        Certificate Not Found
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-16 p-8 border rounded-xl shadow">

      <h1 className="text-3xl font-bold text-green-600 mb-6">
        ✅ Certificate Verified
      </h1>

      <p>
        <b>Name:</b> {result.studentName}
      </p>

      <p>
        <b>Exam:</b> {result.examName}
      </p>

      <p>
        <b>Marks:</b> {result.marks}
      </p>

      <p>
        <b>Percentage:</b> {result.percentage}%
      </p>

      <p>
        <b>Grade:</b> {result.grade}
      </p>

    </div>
  );
}