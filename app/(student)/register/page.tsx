"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Phone,
  School,
  Hash,
  BadgeCheck,
} from "lucide-react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    roll: "",
    registration: "",
    phone: "",
    institute: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    alert(data.message);

    setLoading(false);

    if (data.success) {
      setFormData({
        name: "",
        email: "",
        password: "",
        roll: "",
        registration: "",
        phone: "",
        institute: "",
      });
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-900 via-blue-800 to-cyan-700 flex items-center justify-center p-6">

      {/* Background Blur */}
      <div className="absolute w-96 h-96 bg-cyan-400 rounded-full blur-[150px] opacity-30 -top-20 -left-20"></div>

      <div className="absolute w-96 h-96 bg-pink-500 rounded-full blur-[150px] opacity-20 bottom-0 right-0"></div>

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center text-white p-10">

          <h1 className="text-5xl font-bold mb-6">
            Online Exam
          </h1>

          <p className="text-lg text-gray-200 leading-8">
            Register yourself to participate in
            professional online examinations.
          </p>

          <div className="mt-10 space-y-4">

            <div className="flex items-center gap-3">
              <BadgeCheck className="text-green-400" />
              Secure Registration
            </div>

            <div className="flex items-center gap-3">
              <BadgeCheck className="text-green-400" />
              Instant Login
            </div>

            <div className="flex items-center gap-3">
              <BadgeCheck className="text-green-400" />
              Live Result System
            </div>

          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-10">

          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Student Registration
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <Input
              icon={<User size={18} />}
              placeholder="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />

            <Input
              icon={<Mail size={18} />}
              placeholder="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />

            <Input
              icon={<Lock size={18} />}
              placeholder="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />

            <Input
              icon={<Hash size={18} />}
              placeholder="Roll Number"
              name="roll"
              value={formData.roll}
              onChange={handleChange}
            />

            <Input
              icon={<BadgeCheck size={18} />}
              placeholder="Registration Number"
              name="registration"
              value={formData.registration}
              onChange={handleChange}
            />

            <Input
              icon={<Phone size={18} />}
              placeholder="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />

            <Input
              icon={<School size={18} />}
              placeholder="Institute Name"
              name="institute"
              value={formData.institute}
              onChange={handleChange}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:scale-105 duration-300 text-white font-semibold py-4 rounded-xl shadow-lg"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

type InputProps = {
  icon: React.ReactNode;
  placeholder: string;
  name: string;
  value: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function Input({
  icon,
  placeholder,
  name,
  value,
  type = "text",
  onChange,
}: InputProps) {
  return (
    <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-300 transition">

      <div className="text-gray-500 mr-3">
        {icon}
      </div>

      <input
        className="w-full outline-none bg-transparent"
        placeholder={placeholder}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}