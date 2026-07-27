"use client";

interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  onChange,
}: Props) {
  return (
    <div className="flex justify-center gap-3 mt-8">

      <button
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className="bg-gray-700 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        Previous
      </button>

      <span className="font-bold">
        {page} / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        Next
      </button>

    </div>
  );
}