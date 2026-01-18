import React from "react";
import { Link } from "react-router-dom";

const StudentListItem = ({ student }) => {
  console.log(student);

  return (
    <div className="border p-4 rounded shadow-sm flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold">{student.name}</h3>
        <p className="text-sm text-gray-600">
          Referral Code: {student.referralCode}
        </p>
        <p className="text-sm font-medium">
          Total Spent: ₹{student.totalSpent}
        </p>
      </div>
      <Link
        to={`/students/${student.id}`}
        className="text-blue-600 hover:underline"
      >
        View Details
      </Link>
    </div>
  );
};

export default StudentListItem;
