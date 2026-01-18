import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents } from "../redux/slices/studentsSlice";
import StudentListItem from "../components/StudentListItem";
import { Link } from "react-router-dom";

const StudentsPage = () => {
  const dispatch = useDispatch();
  const { students, loading, error } = useSelector((state) => state.students);
  console.log(students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  if (loading) return <p className="p-6">Loading students...</p>;
  if (error) return <p className="p-6 text-red-500">Error: {error}</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Students</h1>
        <Link
          to="/create-student"
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Add Student
        </Link>
      </div>

      <div className="space-y-3">
        {students.map((student) => (
          <StudentListItem key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
};

export default StudentsPage;
