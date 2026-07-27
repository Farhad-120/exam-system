"use client";

interface Props {
  open: boolean;
  onClose: () => void;
  student: any;
}

export default function StudentModal({
  open,
  onClose,
  student,
}: Props) {
  if (!open || !student) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white rounded-xl shadow-xl w-[700px] p-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Student Profile
          </h2>

          <button
            onClick={onClose}
            className="text-red-600 text-xl"
          >
            ✕
          </button>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <p><b>Name:</b> {student.student.name}</p>
            <p><b>Email:</b> {student.student.email}</p>
            <p><b>Phone:</b> {student.student.phone}</p>
            <p><b>Institute:</b> {student.student.institute}</p>
            <p><b>Roll:</b> {student.student.roll}</p>
            <p><b>Registration:</b> {student.student.registration}</p>
          </div>

          <div>

            <p><b>Total Exam:</b> {student.stats.totalExam}</p>

            <p><b>Highest Score:</b> {student.stats.highestScore}%</p>

            <p><b>Average Score:</b> {student.stats.averageScore}%</p>

            <p>
              <b>Last Exam:</b>{" "}
              {student.stats.lastExam
                ? new Date(
                    student.stats.lastExam.createdAt
                  ).toLocaleDateString()
                : "-"}
            </p>

            <p>
              <b>Registered:</b>{" "}
              {new Date(
                student.student.createdAt
              ).toLocaleDateString()}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}