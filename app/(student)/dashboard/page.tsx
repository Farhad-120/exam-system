"use client";

import { useEffect, useState } from "react";

import ProfileCard from "@/components/student/ProfileCard";
import StatsCard from "@/components/student/StatsCard";
import PerformanceChart from "@/components/charts/PerformanceChart";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const studentId = localStorage.getItem("studentId");

        if (!studentId) {
          setLoading(false);
          return;
        }

        // Dashboard Data
        const dashboardRes = await fetch(
          `/api/student/dashboard?studentId=${studentId}`
        );

        const dashboardResult = await dashboardRes.json();

        if (dashboardResult.success) {
          setData(dashboardResult);
        }

        // Performance Chart Data
        const chartRes = await fetch(
          `/api/analytics?studentId=${studentId}`
        );

        const chartResult = await chartRes.json();

        if (chartResult.success) {
          setChartData(chartResult.results);
        }

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Loading Dashboard...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen text-red-600">
        Dashboard Data Not Found
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">

      <h1 className="text-3xl font-bold">
        Student Dashboard
      </h1>

      <ProfileCard student={data.student} />

      <div className="grid md:grid-cols-4 gap-6">

        <StatsCard
          title="Total Exams"
          value={data.stats.totalExam}
        />

        <StatsCard
          title="Highest Score"
          value={`${data.stats.highestScore}%`}
        />

        <StatsCard
          title="Average Score"
          value={`${data.stats.averageScore}%`}
        />

        <StatsCard
          title="Last Grade"
          value={data.stats.latestResult?.grade || "-"}
        />

      </div>

      {/* Performance Chart */}

      <PerformanceChart
        data={chartData}
      />

    </div>
  );
}