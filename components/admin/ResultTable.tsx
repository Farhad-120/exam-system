"use client";

interface Props {
  results: any[];
  onView: (id: string) => void;
}

export default function ResultTable({
  results,
  onView,
}: Props) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr className="text-left">
            <th className="p-3">Student</th>
            <th className="p-3">Exam</th>
            <th className="p-3">Correct</th>
            <th className="p-3">Wrong</th>
            <th className="p-3">Marks</th>
            <th className="p-3">%</th>
            <th className="p-3">Grade</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {results.length > 0 ? (
            results.map((result) => (
              <tr
                key={result._id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-3">
                  {result.studentName}
                </td>

                <td>{result.examName}</td>

                <td>{result.correctAnswer}</td>

                <td>{result.wrongAnswer}</td>

                <td>{result.marks}</td>

                <td>{result.percentage}%</td>

                <td>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                    {result.grade}
                  </span>
                </td>

                <td>
                  <button
                    onClick={() => onView(result._id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={8}
                className="text-center py-8 text-gray-500"
              >
                No Results Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}