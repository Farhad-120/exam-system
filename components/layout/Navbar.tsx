export default function Navbar() {
  return (
    <header className="bg-blue-700 text-white h-16 flex items-center justify-between px-8 shadow">

      <h1 className="text-2xl font-bold">
        PBS Online Exam
      </h1>

      <div className="flex items-center gap-4">

        <div className="text-right">

          <p className="font-semibold">
            Student
          </p>

          <small>Online</small>

        </div>

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="rounded-full w-10 h-10"
        />

      </div>

    </header>
  );
}