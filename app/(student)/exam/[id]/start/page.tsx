"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import QuestionCard from "@/components/exam/QuestionCard";
import QuestionPalette from "@/components/exam/QuestionPalette";
import Timer from "@/components/exam/Timer";
import Navigation from "@/components/exam/Navigation";
import SubmitButton from "@/components/exam/SubmitButton";

interface Question {
  _id: string;
  question: string;
  options: string[];
}

export default function ExamAttemptPage() {
  const params = useParams();
  const router = useRouter();
  const examId = params?.id as string;

  const [examTitle, setExamTitle] = useState("");
  const [duration, setDuration] = useState(1800);
  const [studentId, setStudentId] = useState<string | null>(null);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);

  // Logged-in Student-এর ID আনা
  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        const id = data?.user?.id || data?.user?._id;
        setStudentId(id || null);
      } catch (error) {
        console.error(error);
      }
    }

    loadUser();
  }, []);

  // Exam ও Questions Load করা
  useEffect(() => {
    async function loadExam() {
      try {
        const res = await fetch(`/api/exam/${examId}`);

        if (!res.ok) {
          throw new Error("Failed to load exam");
        }

        const data = await res.json();

        if (data.success) {
          setQuestions(data.exam.questions || []);
          setExamTitle(data.exam.title || "Online Exam");
          setDuration((data.exam.duration || 30) * 60);
        } else {
          alert(data.message);
          router.push("/exam");
        }
      } catch (error) {
        console.error(error);
        alert("Failed to load exam");
      } finally {
        setLoading(false);
      }
    }

    if (examId) loadExam();
  }, [examId, router]);

  // Disable Right Click
  useEffect(() => {
    const preventContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    document.addEventListener("contextmenu", preventContextMenu);

    return () => {
      document.removeEventListener(
        "contextmenu",
        preventContextMenu
      );
    };
  }, []);

  // Disable Copy / Paste / View Source
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.ctrlKey &&
        ["c", "v", "x", "u", "a"].includes(
          e.key.toLowerCase()
        )
      ) {
        e.preventDefault();
      }

      if (e.key === "F12") {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // Warn Before Refresh
  useEffect(() => {
    const beforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener(
      "beforeunload",
      beforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        beforeUnload
      );
    };
  }, []);

  function selectAnswer(option: number) {
    setAnswers((prev) => ({
      ...prev,
      [current]: option,
    }));
  }

  async function submitExam() {
    if (!studentId) {
      alert("Student Information পাওয়া যায়নি। আবার Login করুন।");
      return;
    }

    try {
      const payload = {
        studentId,
        examId,

        answers: questions.map((question, index) => ({
          questionId: question._id,
          selectedAnswer:
            answers[index] ?? -1,
        })),
      };

      const res = await fetch("/api/exam/submit", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Submit Failed");

        return;
      }

      // ✅ Warning বন্ধ করে দেওয়া, Redirect করার আগে
      window.onbeforeunload = null;

      alert("Exam Submitted");

      router.push(`/result/${data.result._id}`);
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-2xl font-bold">
        Loading Exam...
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen text-red-600 text-2xl font-bold">
        No Questions Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-7xl mx-auto p-6">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold">
            {examTitle}
          </h1>

          <Timer
            duration={duration}
            onTimeUp={() => {
              alert("Time Up");
              submitExam();
            }}
          />

        </div>

        <div className="grid lg:grid-cols-4 gap-6">

          <div className="lg:col-span-3">

            <QuestionCard
              question={questions[current]}
              selected={answers[current]}
              onSelect={selectAnswer}
              number={current + 1}
            />

            <Navigation
              current={current}
              total={questions.length}
              setCurrent={setCurrent}
            />

          </div>

          <div>

            <QuestionPalette
              total={questions.length}
              current={current}
              answers={answers}
              setCurrent={setCurrent}
            />

            <SubmitButton
              onSubmit={submitExam}
            />

          </div>

        </div>

      </div>

    </div>
  );
}