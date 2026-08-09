"use client";

import QRCodeBox from "./QRCodeBox";

interface Props {
  result: any;
}

export default function Certificate({ result }: Props) {
  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden relative">

      {/* Top Navy Header with Wave */}
      <div className="relative h-56">

        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1000 220"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="navyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>

          <path
            fill="url(#navyGrad)"
            d="M0,0 L1000,0 L1000,120 C 800,190 550,60 0,170 Z"
          />

          <path
            fill="#f59e0b"
            opacity="0.85"
            d="M1000,0 L1000,120 C 880,160 800,150 750,110 C 830,60 900,20 1000,0 Z"
          />
        </svg>

        <div className="relative z-10 px-12 pt-10">
          <p className="text-amber-400 tracking-[6px] text-sm font-semibold">
            CERTIFICATE
          </p>
          <h1 className="text-white text-4xl font-serif tracking-wide mt-1">
            Of Achievement
          </h1>
        </div>

        {/* Ribbon Medal */}
        <div className="absolute left-14 bottom-0 translate-y-1/2 z-20 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-600 flex items-center justify-center border-[6px] border-amber-100 shadow-xl">
            <span className="text-white text-xs font-bold text-center leading-tight drop-shadow">
              {result.grade}
              <br />
              GRADE
            </span>
          </div>

          <svg width="70" height="55" viewBox="0 0 70 55" className="-mt-2">
            <path d="M15,0 L35,0 L35,55 L25,42 L15,55 Z" fill="#1e3a8a" />
            <path d="M35,0 L55,0 L55,55 L45,42 L35,55 Z" fill="#0f172a" />
          </svg>
        </div>

      </div>

      {/* Body */}
      <div className="px-12 pt-16 pb-10">

        <p className="text-gray-500 text-sm tracking-wide text-right md:text-right">
          THIS CERTIFICATE IS PROUDLY PRESENTED FOR HONORABLE ACHIEVEMENT TO
        </p>

        <h2 className="font-serif italic text-5xl text-slate-800 mt-3 mb-3 text-right">
          {result.studentName}
        </h2>

        <div className="w-full flex justify-end">
          <div className="w-40 h-[2px] bg-amber-500 mb-4" />
        </div>

        <p className="text-gray-600 leading-relaxed text-sm text-right ml-auto max-w-xl">
          For successfully completing the online examination{" "}
          <b className="text-slate-800">{result.examName}</b> with a score of{" "}
          <b className="text-slate-800">{result.percentage}%</b>, achieving
          Grade <b className="text-slate-800">{result.grade}</b> and Status{" "}
          <b
            className={
              result.status === "Pass"
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {result.status}
          </b>
          .
        </p>

        {/* Details Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 text-sm">

          <div>
            <p className="text-gray-400">Total Questions</p>
            <p className="font-bold text-slate-800 text-lg">
              {result.totalQuestion}
            </p>
          </div>

          <div>
            <p className="text-gray-400">Correct Answers</p>
            <p className="font-bold text-slate-800 text-lg">
              {result.correctAnswer}
            </p>
          </div>

          <div>
            <p className="text-gray-400">Attempt</p>
            <p className="font-bold text-slate-800 text-lg">
              {result.attemptNo}
            </p>
          </div>

          <div>
            <p className="text-gray-400">Exam Time</p>
            <p className="font-bold text-slate-800 text-lg">
              {result.examTime} Min
            </p>
          </div>

        </div>

        {/* Certificate ID + QR + Signatures */}
        <div className="flex flex-col md:flex-row justify-between items-end mt-14 pt-8 border-t border-gray-200">

          <div>
            <p className="font-serif italic text-2xl text-slate-700 border-b border-gray-400 pb-1 pr-8 inline-block">
              Exam Controller
            </p>
            <p className="text-xs text-gray-400 mt-1">Signature</p>
          </div>

          <div className="text-center my-6 md:my-0">
            <QRCodeBox certificateId={result.certificateId} />
            <p className="text-[10px] text-gray-400 mt-2 font-mono">
              ID: {result.certificateId}
            </p>
          </div>

          <div className="text-right">
            <p className="font-serif italic text-2xl text-slate-700 border-b border-gray-400 pb-1 pl-8 inline-block">
              Director
            </p>
            <p className="text-xs text-gray-400 mt-1">Signature</p>
          </div>

        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          Issued on{" "}
          {new Date(result.createdAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>

      </div>
    </div>
  );
}