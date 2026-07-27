"use client";

import { useEffect, useState } from "react";

import StudentSearch from "@/components/admin/StudentSearch";
import StudentFilter from "@/components/admin/StudentFilter";
import StudentTable from "@/components/admin/StudentTable";
import Pagination from "@/components/admin/Pagination";
import StudentModal from "@/components/admin/StudentModal";

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [open, setOpen] = useState(false);

  async function loadStudents() {
    try {
      const res = await fetch(
        `/api/admin/students?page=${page}&search=${search}`
      );

      const data = await res.json();

      if (data.success) {
        setStudents(data.students);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function viewStudent(id: string) {
    try {
      const res = await fetch(`/api/admin/students/${id}`);

      const data = await res.json();

      if (data.success) {
        setSelectedStudent(data);
        setOpen(true);
      } else {
        alert("Student not found");
      }
    } catch (error) {
      console.error(error);
    }
  }
async function deleteStudent(id: string) {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (!confirmDelete) return;

  try {

    const res = await fetch(
      `/api/admin/students/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await res.json();

    if (data.success) {

      alert("Student Deleted Successfully");

      loadStudents();

    } else {

      alert(data.message);

    }

  } catch (error) {

    console.error(error);

    alert("Delete Failed");

  }
}
  useEffect(() => {
    loadStudents();
  }, [page, search, filter]);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Student Management
      </h1>

      <div className="flex gap-4 mb-6">

        <StudentSearch
          value={search}
          onChange={setSearch}
        />

        <StudentFilter
          value={filter}
          onChange={setFilter}
        />

      </div>

      <StudentTable
  students={students}
  onView={viewStudent}
   onDelete={deleteStudent}
   />

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={setPage}
      />

      <StudentModal
        open={open}
        student={selectedStudent}
        onClose={() => setOpen(false)}
      />

    </div>
  );
}

