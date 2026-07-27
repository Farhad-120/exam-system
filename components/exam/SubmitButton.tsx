"use client";

interface SubmitButtonProps {
  onSubmit: () => void;
}

export default function SubmitButton({
  onSubmit,
}: SubmitButtonProps) {
  const handleSubmit = () => {
    const confirmSubmit = window.confirm(
      "Are you sure you want to submit your exam?\n\nYou will not be able to change your answers after submission."
    );

    if (!confirmSubmit) return;

    onSubmit();
  };

  return (
    <button
      onClick={handleSubmit}
      className="w-full mt-5 bg-green-600 hover:bg-green-700 transition-all duration-300 text-white p-4 rounded-xl font-bold shadow-lg"
    >
      Submit Exam
    </button>
  );
}