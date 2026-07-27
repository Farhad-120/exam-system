"use client";

import QRCodeBox from "./QRCodeBox";

interface Props {
  result: any;
}

export default function Certificate({ result }: Props) {
  return (
    <div className="max-w-5xl mx-auto bg-white border-[10px] border-blue-700 rounded-2xl shadow-2xl p-12">

      {/* Header */}
      <div className="text-center border-b pb-8">

        <h2 className="text-2xl font-semibold text-gray-700">
          Professional Online Examination System
        </h2>

        <h1 className="text-5xl font-bold text-blue-700 mt-4">
          Certificate of Achievement
        </h1>

        <p className="mt-3 text-gray-500">
          This certificate is awarded for successfully completing the examination.
        </p>

      </div>

      {/* Student Name */}
      <div className="text-center mt-10">

        <p className="text-xl text-gray-600">
          This Certificate is Proudly Presented To
        </p>

        <h2 className="text-5xl font-bold text-gray-800 mt-4">
          {result.studentName}
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          Successfully Completed
        </p>

        <h3 className="text-3xl font-semibold text-blue-700 mt-2">
          {result.examName}
        </h3>

      </div>

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-8 mt-12">

        <div className="space-y-3">

          <p>
            <b>Total Questions :</b> {result.totalQuestion}
          </p>

          <p>
            <b>Correct Answers :</b> {result.correctAnswer}
          </p>

          <p>
            <b>Wrong Answers :</b> {result.wrongAnswer}
          </p>

          <p>
            <b>Marks :</b> {result.marks}
          </p>

          <p>
            <b>Percentage :</b> {result.percentage}%
          </p>

        </div>

        <div className="space-y-3">

          <p>
            <b>Grade :</b> {result.grade}
          </p>

          <p>
            <b>Status :</b>{" "}
            <span
              className={`font-bold ${
                result.status === "Pass"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {result.status}
            </span>
          </p>

          <p>
            <b>Attempt :</b> {result.attemptNo}
          </p>

          <p>
            <b>Exam Time :</b> {result.examTime} Minutes
          </p>

          <p>
            <b>Date :</b>{" "}
            {new Date(result.createdAt).toLocaleDateString()}
          </p>

        </div>

      </div>

      {/* Certificate ID + QR */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-14 border-t pt-8">

        <div>

          <h3 className="font-bold text-lg">
            Certificate ID
          </h3>

          <p className="text-blue-700 font-mono mt-2">
            {result.certificateId}
          </p>

        </div>

        <QRCodeBox
          certificateId={result.certificateId}
        />

      </div>

      {/* Signature */}
      <div className="grid grid-cols-2 gap-10 mt-16">

        <div className="text-center">

          <div className="border-t border-black pt-2">
            Exam Controller
          </div>

        </div>

        <div className="text-center">

          <div className="border-t border-black pt-2">
            Director
          </div>

        </div>

      </div>

    </div>
  );
}