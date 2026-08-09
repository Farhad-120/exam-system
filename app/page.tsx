import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-700">
            📘 Professional Online Exam System
          </h1>

          <div className="flex gap-4 items-center">
            <Link href="/login" className="text-gray-700 hover:text-blue-700">
              Login
            </Link>
            <Link
              href="/register"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
            Take Exams,{" "}
            <span className="text-blue-600">Get Certified</span>
          </h2>
          <p className="text-gray-600 mt-5 text-lg">
            আমাদের Professional Online Exam System-এ Register করে
            পরীক্ষা দাও, Instant Result পাও, এবং সফলভাবে পাস করলে
            Certificate সংগ্রহ করো।
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/register"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              এখনই শুরু করো
            </Link>
            <Link
              href="/login"
              className="border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="bg-blue-600 rounded-2xl h-72 md:h-96 flex items-center justify-center text-white text-6xl">
          📝
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-4xl mb-3">⏱️</div>
          <h3 className="font-bold text-lg mb-2">Timed Exams</h3>
          <p className="text-gray-500 text-sm">
            Live Countdown Timer সহ Professional Exam Experience
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-4xl mb-3">📊</div>
          <h3 className="font-bold text-lg mb-2">Instant Result</h3>
          <p className="text-gray-500 text-sm">
            Submit করার সাথে সাথেই Score, Grade, Pass/Fail দেখতে পাও
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-4xl mb-3">🎓</div>
          <h3 className="font-bold text-lg mb-2">Certificate</h3>
          <p className="text-gray-500 text-sm">
            পাস করলেই পাও Verified Digital Certificate
          </p>
        </div>

      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-6 text-center text-gray-500 text-sm">
        © 2026 Professional Online Exam System. All Rights Reserved.
      </footer>

    </div>
  );
}