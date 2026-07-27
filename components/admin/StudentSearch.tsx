"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function StudentSearch({
  value,
  onChange,
}: Props) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search Student..."
      className="border rounded-lg p-3 w-72"
    />
  );
}