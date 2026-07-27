"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import QuestionForm from "@/components/admin/QuestionForm";

export default function EditQuestionPage() {
  const params = useParams();
  const id = params?.id as string;

  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadQuestion() {
      try {
        const res = await fetch(
          `/api/admin/questions/${id}`
        );
        const data = await res.json();

        if (data.success) {
          setQuestion(data.question);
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

    if (id) {
      loadQuestion();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  if (notFound || !question) {
    return (
      <div className="p-10 text-red-600">
        Question not found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Edit Question
      </h1>

      <QuestionForm
        initialData={question}
        isEdit={true}
      />
    </div>
  );
}