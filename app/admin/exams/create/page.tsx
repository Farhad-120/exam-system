"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import RandomQuestionGenerator from "@/components/admin/RandomQuestionGenerator";

export default function CreateExamPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: 30,
    passingMarks: 33,
    startDate: "",
    endDate: "",
    status: "Draft",
  });

  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (selectedQuestions.length === 0) {
      alert("অন্তত একটি Question বাছাই করতে হবে");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/exams", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          totalQuestions: selectedQuestions.length,
          questions: selectedQuestions.map((q) => q._id),
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Exam Created Successfully");
        router.push("/admin/exams");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Create New Exam
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div className="bg-white p-6 rounded-xl shadow space-y-4">

          <div>
            <label className="block font-semibold mb-2">
              Exam Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
              placeholder="e.g. Mathematics Final Exam"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block font-semibold mb-2">
                Duration (Minutes)
              </label>
              <input
                type="number"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Passing Marks
              </label>
              <input
                type="number"
                name="passingMarks"
                value={form.passingMarks}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Start Date
              </label>
              <input
                type="datetime-local"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                End Date
              </label>
              <input
                type="datetime-local"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

          </div>

          <div>
            <label className="block font-semibold mb-2">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>

        </div>

        {/* Random Question Generator */}
        <RandomQuestionGenerator
          onSelect={(questions) => setSelectedQuestions(questions)}
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Exam"}
        </button>

      </form>

    </div>
  );
}