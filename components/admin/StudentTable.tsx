"use client";

import Link from "next/link";

interface Props {
  students: any[];
  onView: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function StudentTable({
  students,
  onView,
  onDelete,
}: Props) {
  return (
    <table className="w-full border rounded-lg overflow-hidden">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-3">Name</th>
          <th>Email</th>
          <th>Institute</th>
          <th>Phone</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.length > 0 ? (
          students.map((student) => (
            <tr
              key={student._id}
              className="border-t text-center hover:bg-gray-50"
            >
              <td className="p-3">{student.name}</td>

              <td>{student.email}</td>

              <td>{student.institute}</td>

              <td>{student.phone}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    student.status === "inactive"
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {student.status === "inactive"
                    ? "Inactive"
                    : "Active"}
                </span>
              </td>

              <td className="flex justify-center gap-2 p-2">
                <button
                  onClick={() => onView(student._id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                >
                  View
                </button>

                <Link
                  href={`/admin/students/edit/${student._id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() => onDelete(student._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan={6}
              className="py-8 text-center text-gray-500"
            >
              No Students Found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}