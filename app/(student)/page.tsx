import ProfileCard from "@/components/student/ProfileCard";
import StatsCard from "@/components/student/StatsCard";

export default function StudentPage() {
  // Demo Student Data
  const student = {
    name: "John Doe",
    email: "john@example.com",
    institute: "Dhaka University",
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Student Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Pass student object here */}
        <ProfileCard student={student} />

        {/* Pass title and value here */}
        <StatsCard title="Total Exams" value={12} />
      </div>
    </div>
  );
}