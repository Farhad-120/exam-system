"use client";

import { useEffect, useState } from "react";
import Certificate from "@/components/certificate/Certificate";

export default function CertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const { id } = await params;

      const res = await fetch(`/api/admin/results/${id}`);
      const data = await res.json();

      if (data.success) {
        setResult(data.result);
      }
    }

    load();
  }, [params]);

  if (!result) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading Certificate...
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-10">

      <Certificate result={result} />

      <div className="flex justify-center mt-10">

        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Print Certificate
        </button>

      </div>

    </div>
  );
}