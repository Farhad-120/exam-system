import DashboardCard from "@/components/admin/DashboardCard";

export default function AdminDashboard() {
  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <DashboardCard
          title="Students"
          value={250}
        />

        <DashboardCard
          title="Questions"
          value={150}
        />

        <DashboardCard
          title="Exams"
          value={120}
        />

        <DashboardCard
          title="Pass Rate"
          value="86%"
        />

      </div>

    </div>
  );
}