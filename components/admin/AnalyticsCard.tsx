"use client";

interface Props {
  title: string;
  value: string | number;
}

export default function AnalyticsCard({
  title,
  value,
}: Props) {
  return (
    <div className="bg-white rounded-xl border shadow-md p-6 hover:shadow-lg transition-all duration-300">
      <h2 className="text-sm font-medium text-gray-500">
        {title}
      </h2>

      <p className="mt-3 text-3xl font-bold text-blue-600">
        {value}
      </p>
    </div>
  );
}