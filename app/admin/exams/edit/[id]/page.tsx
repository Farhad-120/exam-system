"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditExamPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: 30,
    totalQuestions: 30,
    passingMarks: 33,
    startDate: "",
    endDate: "",
    status: "Draft",
  });

  useEffect(() => {
    async function loadExam() {
      try {
        const res = await fetch(`/api/admin/exams/${id}`);
        const data = await res.json();

        if (data.success) {
          setForm({
            title: data.exam.title,
            description: data.exam.description,
            duration: data.exam.duration,
            totalQuestions: data.exam.totalQuestions,
            passingMarks: data.exam.passingMarks,
            startDate: data.exam.startDate?.slice(0, 16),
            endDate: data.exam.endDate?.slice(0, 16),
            status: data.exam.status,
          });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadExam();
  }, [id]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setSaving(true);

    try {
      const res = await fetch(`/api/admin/exams/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Exam Updated Successfully");
        router.push("/admin/exams");
      } else {
        alert("Update Failed");
      }
    } catch (error) {
      console.error(error);
    }

    setSaving(false);
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">
        Edit Exam
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg p-8 space-y-6"
      >

        <input
          className="w-full border rounded-lg p-3"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Exam Title"
        />

        <textarea
          className="w-full border rounded-lg p-3"
          rows={4}
          name="description"
          value={form.description}
          onChange={handleChange}
        />

        <div className="grid md:grid-cols-3 gap-5">

          <input
            type="number"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            name="totalQuestions"
            value={form.totalQuestions}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            name="passingMarks"
            value={form.passingMarks}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            type="datetime-local"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="datetime-local"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

        </div>

        <select
          className="w-full border rounded-lg p-3"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
        </select>

        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg"
        >
          {saving ? "Updating..." : "Update Exam"}
        </button>

      </form>

    </div>
  );
}