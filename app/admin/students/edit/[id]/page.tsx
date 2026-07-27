"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditStudentPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    institute: "",
    roll: "",
    registration: "",
  });

  useEffect(() => {
    async function loadStudent() {
      const res = await fetch(`/api/admin/students/${id}`);
      const data = await res.json();

      setForm({
        name: data.student.name || "",
        email: data.student.email || "",
        phone: data.student.phone || "",
        institute: data.student.institute || "",
        roll: data.student.roll || "",
        registration: data.student.registration || "",
      });

      setLoading(false);
    }

    loadStudent();
  }, [id]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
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

    const res = await fetch(
      `/api/admin/students/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(form),
      }
    );

    const data = await res.json();

    if (data.success) {
      alert("Student Updated Successfully");
      router.push("/admin/students");
    } else {
      alert(data.message || "Update Failed");
    }
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white shadow rounded-xl p-8">

      <h1 className="text-3xl font-bold mb-8">
        Edit Student
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Student Name"
          className="w-full border p-3 rounded"
          required
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border p-3 rounded"
          required
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full border p-3 rounded"
        />

        <input
          name="institute"
          value={form.institute}
          onChange={handleChange}
          placeholder="Institute"
          className="w-full border p-3 rounded"
        />

        <input
          name="roll"
          value={form.roll}
          onChange={handleChange}
          placeholder="Roll"
          className="w-full border p-3 rounded"
        />

        <input
          name="registration"
          value={form.registration}
          onChange={handleChange}
          placeholder="Registration"
          className="w-full border p-3 rounded"
        />

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Save Changes
        </button>

      </form>

    </div>
  );
}