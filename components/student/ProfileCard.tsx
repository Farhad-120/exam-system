interface Props {
  student: any;
}

export default function ProfileCard({
  student,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex items-center gap-4">

        <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
          {student.name.charAt(0)}
        </div>

        <div>

          <h2 className="text-2xl font-bold">
            {student.name}
          </h2>

          <p>{student.email}</p>

          <p>{student.institute}</p>

        </div>

      </div>

    </div>
  );
}