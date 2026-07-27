"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function StudentFilter({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border rounded-lg p-3"
    >
      <option value="">All Students</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select>
  );
}