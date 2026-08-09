"use client";

import { useEffect, useState } from "react";

export default function VerifyPage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const { certificateId } = await params;

        const res = await fetch(`/api/verify/${certificateId}`);
        const data = await res.json();

        if (data.success) {
          setResult(data.result);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error(error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [params]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <p className="text-gray-500">Verifying certificate...</p>
      </div>
    );
  }

  if (notFound || !result) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-10 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-red-600 mb-2">
            Certificate Not Found
          </h1>
          <p className="text-gray-500">
            This Certificate ID does not exist in our records, or may
            have been mistyped. Please double-check and try again.
          </p>
        </div>
      </div>
    );
  }

  const isPass = result.status === "Pass";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Header */}
        <div
          className={`p-8 text-center text-white ${
            isPass ? "bg-green-600" : "bg-gray-500"
          }`}
        >
          <div className="text-6xl mb-3">
            {isPass ? "✅" : "⚠️"}
          </div>
          <h1 className="text-2xl font-bold">
            {isPass
              ? "Certificate Successfully Verified"
              : "Record Found — Exam Not Passed"}
          </h1>
          <p className="text-sm mt-1 opacity-90">
            Issued by Professional Online Examination System
          </p>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">

          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-800">
              {result.studentName}
            </h2>
            <p className="text-gray-500 mt-1">
              successfully completed
            </p>
            <p className="text-xl font-semibold text-blue-700 mt-1">
              {result.examName}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-b border-gray-100 py-6">

            <div className="text-center">
              <p className="text-xs text-gray-400 uppercase">Grade</p>
              <p className="text-lg font-bold text-slate-800">
                {result.grade}
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400 uppercase">Score</p>
              <p className="text-lg font-bold text-slate-800">
                {result.percentage}%
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400 uppercase">Marks</p>
              <p className="text-lg font-bold text-slate-800">
                {result.marks}/{result.totalQuestion}
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400 uppercase">Status</p>
              <p
                className={`text-lg font-bold ${
                  isPass ? "text-green-600" : "text-red-600"
                }`}
              >
                {result.status}
              </p>
            </div>

          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
            <div>
              <span className="text-gray-400">Certificate ID: </span>
              <span className="font-mono text-slate-700">
                {result.certificateId}
              </span>
            </div>
            <div>
              <span className="text-gray-400">Issued on: </span>
              <span className="text-slate-700">
                {new Date(result.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 pt-2">
            This page confirms the authenticity of the certificate
            issued against the ID above. If any details look
            incorrect, please contact the issuing institution.
          </p>

        </div>
      </div>
    </div>
  );
}