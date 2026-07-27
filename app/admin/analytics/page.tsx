"use client";

import { useEffect, useState } from "react";

import AnalyticsCard from "@/components/admin/AnalyticsCard";
import PerformanceChart from "@/components/analytics/PerformanceChart";
import PassFailChart from "@/components/analytics/PassFailChart";
import ScoreBarChart from "@/components/analytics/ScoreBarChart";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        // Dashboard Statistics
        const res = await fetch("/api/admin/analytics");
        const result = await res.json();

        if (result.success) {
          setData(result);
        }

        // Chart Data
        const chart = await fetch("/api/analytics");
        const chartResult = await chart.json();

        if (chartResult.success) {
          setChartData(chartResult.results);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadAnalytics();
  }, []);

  if (!data) {
    return (
      <div className="p-10 text-xl">
        Loading Analytics...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Analytics Dashboard
      </h1>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-4 gap-6">

        <AnalyticsCard
          title="Students"
          value={data.totalStudents}
        />

        <AnalyticsCard
          title="Questions"
          value={data.totalQuestions}
        />

        <AnalyticsCard
          title="Exams"
          value={data.totalExams}
        />

        <AnalyticsCard
          title="Average Score"
          value={`${data.averageScore}%`}
        />

        <AnalyticsCard
          title="Pass"
          value={data.passCount}
        />

        <AnalyticsCard
          title="Fail"
          value={data.failCount}
        />

        <AnalyticsCard
          title="Highest"
          value={`${data.highestScore}%`}
        />

        <AnalyticsCard
          title="Lowest"
          value={`${data.lowestScore}%`}
        />

      </div>

      {/* Pie Chart + Bar Chart */}
      <div className="grid md:grid-cols-2 gap-6">

        <PassFailChart
          pass={data.passCount}
          fail={data.failCount}
        />

        <ScoreBarChart
          data={chartData}
        />

      </div>

      {/* Line Chart */}
      <PerformanceChart
        data={chartData}
      />

    </div>
  );
}