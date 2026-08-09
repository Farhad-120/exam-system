"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    setLoading(false);

    if (!res.ok) {
      alert(data.message);
      return;
    }

    console.log("LOGIN RESPONSE:", data);

    // ✅ Fix: id বা _id যেকোনো Key থাকলেই Save হবে
    const studentId = data.user?.id || data.user?._id;

    if (studentId) {
      localStorage.setItem("studentId", studentId);
    } else {
      console.warn("studentId পাওয়া যায়নি! data.user Check করো:", data.user);
    }

    alert("Login Successful");

    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-8">
          Student Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded-lg p-3"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border rounded-lg p-3"
            value={form.password}
            onChange={handleChange}
          />

          <button
            className="w-full bg-blue-600 text-white rounded-lg p-3"
          >
            {loading ? "Please Wait..." : "Login"}
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          একাউন্ট নেই?{" "}
          <a
          
            href="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Registration করুন
          </a>
        </p>

      </div>

    </div>
  );
}