import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { fetchSnacks, updateSnackStock } from "../redux/slices/snacksSlice";
import { fetchStudents } from "../redux/slices/studentsSlice";
import { createOrder } from "../redux/slices/ordersSlice";

import SnackCard from "../components/SnackCard";
import OrderModal from "../components/OrderModal";
import { updateStudentSpent } from "../redux/slices/studentsSlice";

const SnacksPage = () => {
  const dispatch = useDispatch();

  const {
    snacks,
    loading: snacksLoading,
    error: snacksError,
  } = useSelector((state) => state.snacks);

  const {
    students,
    loading: studentsLoading,
    error: studentsError,
  } = useSelector((state) => state.students);

  const [selectedSnack, setSelectedSnack] = useState(null);

  useEffect(() => {
    dispatch(fetchSnacks());
    dispatch(fetchStudents());
  }, [dispatch]);

  const handleOrderClick = (snack) => {
    setSelectedSnack(snack);
  };

  const handleCloseModal = () => {
    setSelectedSnack(null);
  };

  const handleSubmitOrder = async (orderData) => {
    const remainingStock = selectedSnack.ordersCount - orderData.quantity;

    if (remainingStock < 0) {
      alert("Out of Stock");
      return;
    }

    try {
      // 1 Create order
      const createdOrder = await dispatch(createOrder(orderData)).unwrap();

      // 2️ Update snack stock in DB
      await dispatch(
        updateSnackStock({
          snackId: selectedSnack.id,
          newCount: remainingStock,
        })
      ).unwrap();

      // 3️ Update student's totalSpent
      const selectedStudent = students.find(
        (s) => s.id === orderData.studentId
      );

      const orderAmount = selectedSnack.price * orderData.quantity;

      const newTotal = (selectedStudent.totalSpent || 0) + orderAmount;

      await dispatch(
        updateStudentSpent({
          studentId: selectedStudent.id,
          newTotal: newTotal,
        })
      ).unwrap();

      alert("Order placed successfully!");
      setSelectedSnack(null);
    } catch (error) {
      alert("Order failed: " + error.message);
    }
  };

  if (snacksLoading || studentsLoading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (snacksError) {
    return (
      <p className="text-center mt-10 text-red-500">Failed to load snacks</p>
    );
  }

  if (studentsError) {
    return (
      <p className="text-center mt-10 text-red-500">Failed to load students</p>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Snacks</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {snacks.map((snack) => (
          <SnackCard key={snack.id} snack={snack} onOrder={handleOrderClick} />
        ))}
      </div>

      {selectedSnack && (
        <OrderModal
          snack={selectedSnack}
          students={students}
          onClose={handleCloseModal}
          onSubmit={handleSubmitOrder}
        />
      )}
    </div>
  );
};

export default SnacksPage;
