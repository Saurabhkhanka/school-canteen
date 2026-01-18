import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSnacks,
  updateSnackStock,
  addNewSnack,
} from "../redux/slices/snacksSlice";

const AdminSnacksPage = () => {
  const dispatch = useDispatch();
  const { snacks } = useSelector((state) => state.snacks);

  const [newSnack, setNewSnack] = useState({
    name: "",
    price: "",
    ordersCount: "",
  });

  useEffect(() => {
    dispatch(fetchSnacks());
  }, [dispatch]);

  const handleRestock = (snack) => {
    const addedQty = Number(prompt("Enter quantity to add"));

    if (!addedQty || addedQty <= 0) return;

    dispatch(
      updateSnackStock({
        snackId: snack.id,
        newCount: snack.ordersCount + addedQty,
      })
    );
  };

  const handleAddSnack = (e) => {
    e.preventDefault();

    dispatch(
      addNewSnack({
        name: newSnack.name,
        price: Number(newSnack.price),
        ordersCount: Number(newSnack.ordersCount),
      })
    );

    setNewSnack({ name: "", price: "", ordersCount: "" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin – Manage Snacks</h1>

      {/* Existing Snacks */}
      <div className="space-y-3">
        {snacks.map((snack) => (
          <div
            key={snack.id}
            className="flex justify-between items-center border p-3 rounded"
          >
            <div>
              <p className="font-semibold">{snack.name}</p>
              <p>Stock: {snack.ordersCount}</p>
            </div>

            <button
              onClick={() => handleRestock(snack)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Restock
            </button>
          </div>
        ))}
      </div>

      {/* Add New Snack */}
      <h2 className="text-xl font-bold mt-8 mb-2">Add New Snack</h2>

      <form onSubmit={handleAddSnack} className="space-y-2 max-w-sm">
        <input
          placeholder="Snack Name"
          value={newSnack.name}
          onChange={(e) => setNewSnack({ ...newSnack, name: e.target.value })}
          className="border p-2 w-full"
          required
        />

        <input
          placeholder="Price"
          type="number"
          value={newSnack.price}
          onChange={(e) => setNewSnack({ ...newSnack, price: e.target.value })}
          className="border p-2 w-full"
          required
        />

        <input
          placeholder="Initial Stock"
          type="number"
          value={newSnack.ordersCount}
          onChange={(e) =>
            setNewSnack({ ...newSnack, ordersCount: e.target.value })
          }
          className="border p-2 w-full"
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Snack
        </button>
      </form>
    </div>
  );
};

export default AdminSnacksPage;
