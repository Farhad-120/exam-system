"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch(
        "/api/student/dashboard",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            studentId: "USER_ID",
          }),
        }
      );

      const data = await res.json();

      setHistory(data.history);
    }

    load();
  }, []);

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Exam History
      </h1>

      <table className="w-full border">

        <thead>

          <tr className="bg-gray-200">

            <th className="p-3">Date</th>

            <th>Score</th>

            <th>Percentage</th>

            <th>Grade</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {history.map((item) => (
            <tr
              key={item._id}
              className="text-center border-b"
            >
              <td className="p-3">
                {new Date(
                  item.createdAt
                ).toLocaleDateString()}
              </td>

              <td>{item.score}</td>

              <td>{item.percentage}%</td>

              <td>{item.grade}</td>

              <td
                className={
                  item.status === "PASS"
                    ? "text-green-600"
                    : "text-red-600"
                }
              >
                {item.status}
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}