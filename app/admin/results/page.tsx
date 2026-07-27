"use client";

import { useEffect, useState } from "react";

import AnalyticsCard from "@/components/admin/AnalyticsCard";
import ResultSearch from "@/components/admin/ResultSearch";
import ResultTable from "@/components/admin/ResultTable";
import Pagination from "@/components/admin/Pagination";
import ResultModal from "@/components/admin/ResultModal";

export default function ResultsPage() {
  const [results, setResults] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedResult, setSelectedResult] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const [analytics, setAnalytics] = useState<any>(null);

  async function loadResults() {
    try {
      const res = await fetch(
        `/api/admin/results?page=${page}&search=${search}`
      );

      const data = await res.json();

      if (data.success) {
        setResults(data.results);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function loadAnalytics() {
    try {
      const res = await fetch("/api/admin/results/analytics");

      const data = await res.json();

      if (data.success) {
        setAnalytics(data.analytics);
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function viewResult(id: string) {
    try {
      const res = await fetch(`/api/admin/results/${id}`);

      const data = await res.json();

      if (data.success) {
        setSelectedResult(data.result);
        setOpen(true);
      } else {
        alert("Result not found");
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadResults();
    loadAnalytics();
  }, [page, search]);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Result Management
      </h1>

      {analytics && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">

          <AnalyticsCard
            title="Students"
            value={analytics.totalStudents}
          />

          <AnalyticsCard
            title="Results"
            value={analytics.totalResults}
          />

          <AnalyticsCard
            title="Highest"
            value={`${analytics.highestScore}%`}
          />

          <AnalyticsCard
            title="Average"
            value={`${analytics.averageScore}%`}
          />

          <AnalyticsCard
            title="Pass"
            value={analytics.passCount}
          />

          <AnalyticsCard
            title="Fail"
            value={analytics.failCount}
          />

        </div>
      )}

      <div className="mb-6">
        <ResultSearch
          value={search}
          onChange={setSearch}
        />
      </div>

      <ResultTable
        results={results}
        onView={viewResult}
      />

      <div className="mt-6">
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={setPage}
        />
      </div>

      <ResultModal
        open={open}
        result={selectedResult}
        onClose={() => setOpen(false)}
      />

    </div>
  );
}