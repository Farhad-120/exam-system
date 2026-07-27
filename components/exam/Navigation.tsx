interface Props {
  current: number;
  total: number;
  setCurrent: (value: number) => void;
}

export default function Navigation({
  current,
  total,
  setCurrent,
}: Props) {
  return (
    <div className="flex justify-between mt-6">

      <button
        disabled={current === 0}
        onClick={() => setCurrent(current - 1)}
        className="bg-gray-800 text-white px-6 py-2 rounded disabled:opacity-40"
      >
        Previous
      </button>

      <button
        disabled={current === total - 1}
        onClick={() => setCurrent(current + 1)}
        className="bg-blue-600 text-white px-6 py-2 rounded disabled:opacity-40"
      >
        Next
      </button>

    </div>
  );
}