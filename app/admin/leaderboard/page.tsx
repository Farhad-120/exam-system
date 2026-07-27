"use client";

import { useEffect, useState } from "react";
import LeaderboardTable from "@/components/admin/LeaderboardTable";

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  async function loadLeaderboard() {
    try {
      const res = await fetch("/api/admin/leaderboard");
      const data = await res.json();

      if (data.success) {
        setLeaderboard(data.leaderboard);
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadLeaderboard();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Leaderboard
      </h1>

      <LeaderboardTable
        leaderboard={leaderboard}
      />
    </div>
  );
}