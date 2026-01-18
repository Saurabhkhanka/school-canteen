import React from "react";

const SnackCard = ({ snack, onOrder }) => {
  const isOutOfStock = snack.ordersCount < 1;

  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition cursor-pointer">
      <h3 className="text-lg font-semibold mb-2">{snack.name}</h3>
      <p>Price: ₹{snack.price}</p>
      <p>Available: {snack.ordersCount}</p>
      {isOutOfStock ? (
        <p className="text-red-600 font-semibold mt-2">Out of Stock</p>
      ) : (
        <button
          onClick={() => onOrder(snack)}
          className="mt-3 bg-blue-600 text-white px-3 py-1 rounded"
        >
          Order
        </button>
      )}
    </div>
  );
};

export default SnackCard;
