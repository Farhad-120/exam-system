"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface QuestionFormProps {
  initialData?: {
    _id?: string;
    question: string;
    options: string[];
    answer: number;
    category: string;
    difficulty: string;
  };
  isEdit?: boolean;
}

export default function QuestionForm({
  initialData,
  isEdit = false,
}: QuestionFormProps) {
  const router = useRouter();

  const [form, setForm] = useState({
    question: initialData?.question || "",
    options: initialData?.options || ["", "", "", ""],
    answer: initialData?.answer ?? 0,
    category: initialData?.category || "General",
    difficulty: initialData?.difficulty || "Medium",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  function handleOptionChange(index: number, value: string) {
    const updated = [...form.options];
    updated[index] = value;
    setForm({ ...form, options: updated });
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function validate() {
    const newErrors: { [key: string]: string } = {};

    if (!form.question.trim())
      newErrors.question = "Question লিখতে হবে";

    form.options.forEach((opt, i) => {
      if (!opt.trim()) {
        newErrors[`option${i}`] = `Option ${String.fromCharCode(
          65 + i
        )} লিখতে হবে`;
      }
    });

    if (!form.category.trim())
      newErrors.category = "Category লিখতে হবে";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const url = isEdit
        ? `/api/admin/questions/${initialData?._id}`
        : `/api/admin/questions`;

      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          answer: Number(form.answer),
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert(
          isEdit
            ? "Question Updated Successfully"
            : "Question Created Successfully"
        );
        router.push("/admin/questions");
        router.refresh();
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white p-6 rounded-xl shadow max-w-3xl"
    >
      {/* Question */}
      <div>
        <label className="block font-semibold mb-2">
          Question
        </label>
        <textarea
          name="question"
          value={form.question}
          onChange={handleChange}
          rows={3}
          className="w-full border rounded-lg p-3"
          placeholder="Enter your question here..."
        />
        {errors.question && (
          <p className="text-red-600 text-sm mt-1">
            {errors.question}
          </p>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {form.options.map((opt, index) => (
          <div key={index}>
            <label className="block font-semibold mb-2">
              Option {String.fromCharCode(65 + index)}
            </label>
            <input
              value={opt}
              onChange={(e) =>
                handleOptionChange(index, e.target.value)
              }
              className="w-full border rounded-lg p-3"
              placeholder={`Option ${String.fromCharCode(
                65 + index
              )}`}
            />
            {errors[`option${index}`] && (
              <p className="text-red-600 text-sm mt-1">
                {errors[`option${index}`]}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Correct Answer */}
      <div>
        <label className="block font-semibold mb-2">
          Correct Answer
        </label>
        <select
          name="answer"
          value={form.answer}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        >
          {form.options.map((opt, index) => (
            <option key={index} value={index}>
              Option {String.fromCharCode(65 + index)}
              {opt ? ` — ${opt}` : ""}
            </option>
          ))}
        </select>
      </div>

      {/* Category & Difficulty */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold mb-2">
            Category
          </label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. Math, Science, GK"
          />
          {errors.category && (
            <p className="text-red-600 text-sm mt-1">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Difficulty
          </label>
          <select
            name="difficulty"
            value={form.difficulty}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
      >
        {loading
          ? "Saving..."
          : isEdit
          ? "Update Question"
          : "Save Question"}
      </button>
    </form>
  );
}