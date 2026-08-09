"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";

export default function ImportQuestionsPage() {
  const router = useRouter();

  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setResult(null);

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = event.target?.result;
        const workbook = XLSX.read(data, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const rows = XLSX.utils.sheet_to_json(sheet);

        setPreview(rows);
      } catch (error) {
        console.error(error);
        alert("Failed to read file. Please check the format.");
      }
    };

    reader.readAsBinaryString(file);
  }

  async function handleImport() {
    if (preview.length === 0) {
      alert("Please select a file first");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/questions/bulk-import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ questions: preview }),
      });

      const data = await res.json();
      setResult(data);

      if (data.success) {
        setPreview([]);
        setFileName("");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  }

  function downloadSampleTemplate() {
    const sample = [
      {
        question: "What is the capital of Bangladesh?",
        optionA: "Dhaka",
        optionB: "Chittagong",
        optionC: "Khulna",
        optionD: "Rajshahi",
        answer: 0,
        category: "General Knowledge",
        difficulty: "Easy",
      },
    ];

    const ws = XLSX.utils.json_to_sheet(sample);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Questions");
    XLSX.writeFile(wb, "question_import_template.xlsx");
  }

  return (
    <div className="space-y-6 max-w-4xl">

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Bulk Import Questions
        </h1>

        <button
          onClick={downloadSampleTemplate}
          className="bg-gray-200 px-4 py-2 rounded-lg"
        >
          📥 Download Sample Template
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
        <p className="font-semibold mb-2">📋 File Format Instructions:</p>
        <p>Excel/CSV Column গুলো এই নামে হতে হবে:</p>
        <code className="block bg-white p-2 rounded mt-2">
          question | optionA | optionB | optionC | optionD | answer | category | difficulty
        </code>
        <p className="mt-2">
          ⚠️ <strong>answer</strong> কলামে 0, 1, 2, বা 3 দিতে হবে (0 = Option A, 1 = Option B, ইত্যাদি)
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">

        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileChange}
          className="w-full border rounded-lg p-3"
        />

        {fileName && (
          <p className="text-sm text-gray-600">
            📄 Selected: {fileName} ({preview.length} rows found)
          </p>
        )}

        {preview.length > 0 && (
          <div className="overflow-auto max-h-80 border rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  <th className="p-2 text-left">Question</th>
                  <th className="p-2">Options</th>
                  <th className="p-2">Answer</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {preview.slice(0, 20).map((row: any, i: number) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{row.question}</td>
                    <td className="p-2 text-xs">
                      A:{row.optionA} B:{row.optionB} C:{row.optionC} D:{row.optionD}
                    </td>
                    <td className="p-2 text-center">{row.answer}</td>
                    <td className="p-2">{row.category}</td>
                    <td className="p-2">{row.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {preview.length > 20 && (
              <p className="p-2 text-xs text-gray-500 text-center">
                ...and {preview.length - 20} more rows
              </p>
            )}
          </div>
        )}

        <button
          onClick={handleImport}
          disabled={loading || preview.length === 0}
          className="bg-green-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Importing..." : `Import ${preview.length} Questions`}
        </button>

      </div>

      {result && (
        <div
          className={`p-4 rounded-lg ${
            result.success
              ? "bg-green-50 border border-green-300"
              : "bg-red-50 border border-red-300"
          }`}
        >
          {result.success ? (
            <div>
              <p className="font-semibold text-green-700">
                ✅ {result.insertedCount} Questions Imported Successfully!
              </p>
              {result.skippedCount > 0 && (
                <p className="text-yellow-700 mt-1">
                  ⚠️ {result.skippedCount} rows skipped (missing/invalid data)
                </p>
              )}
              <button
                onClick={() => router.push("/admin/questions")}
                className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                View Question Bank
              </button>
            </div>
          ) : (
            <p className="text-red-700">
              ❌ {result.message}
            </p>
          )}
        </div>
      )}

    </div>
  );
}