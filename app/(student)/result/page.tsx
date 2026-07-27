export default function ResultPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-xl p-10 w-[500px]">

        <h1 className="text-3xl font-bold mb-8 text-center">
          Exam Result
        </h1>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span>Correct</span>
            <span>0</span>
          </div>

          <div className="flex justify-between">
            <span>Wrong</span>
            <span>0</span>
          </div>

          <div className="flex justify-between">
            <span>Percentage</span>
            <span>0%</span>
          </div>

          <div className="flex justify-between">
            <span>Grade</span>
            <span>A+</span>
          </div>

          <div className="flex justify-between">
            <span>Status</span>
            <span className="text-green-600 font-bold">
              PASS
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}