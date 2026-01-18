import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudentById } from "../redux/slices/studentsSlice";
import { fetchOrders } from "../redux/slices/ordersSlice";

const StudentDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedStudent, loading, error } = useSelector(
    (state) => state.students
  );
  const { orders } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchStudentById(id));
    dispatch(fetchOrders());
  }, [dispatch, id]);

  if (loading || !selectedStudent) {
    return <p className="p-6">Loading student details...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  const studentOrders = orders.filter(
    (order) => order.studentId === selectedStudent.id
  );

  const totalSpent = studentOrders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">{selectedStudent.name}</h1>
      <p className="mb-4 text-gray-600">
        Referral Code: {selectedStudent.referralCode}
      </p>

      <p className="font-semibold mb-4">Total Spent: ₹{totalSpent}</p>

      <h2 className="text-xl font-semibold mb-2">Orders</h2>

      {studentOrders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <ul className="space-y-2">
          {studentOrders.map((order) => (
            <li
              key={order.id}
              className="border p-3 rounded flex justify-between"
            >
              <div>
                <p className="font-medium">{order.snackName}</p>
                <p className="text-sm text-gray-500">
                  Quantity: {order.quantity}
                </p>
              </div>
              <p className="font-semibold">₹{order.totalAmount}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentDetailPage;
