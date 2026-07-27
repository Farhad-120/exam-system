


"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function ResultSearch({
  value,
  onChange,
}: Props) {
  return (
    <input
      type="text"
      placeholder="Search student..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full md:w-80 border rounded-lg px-4 py-2"
    />
  );
}