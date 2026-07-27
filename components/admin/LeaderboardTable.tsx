"use client";

interface Props {
  leaderboard: any[];
}

export default function LeaderboardTable({
  leaderboard,
}: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Rank</th>
            <th>Name</th>
            <th>Exam</th>
            <th>Marks</th>
            <th>%</th>
            <th>Grade</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {leaderboard.map((student, index) => (
            <tr
              key={student._id}
              className="border-t text-center"
            >
              <td className="p-3 font-bold">
                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : index + 1}
              </td>

              <td>{student.studentName}</td>

              <td>{student.examName}</td>

              <td>{student.marks}</td>

              <td>{student.percentage}%</td>

              <td>{student.grade}</td>

              <td>
                {new Date(
                  student.createdAt
                ).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}