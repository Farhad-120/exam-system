import QuestionForm from "@/components/admin/QuestionForm";

export default function AddQuestionPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Create New Question
      </h1>

      <QuestionForm />
    </div>
  );
}
