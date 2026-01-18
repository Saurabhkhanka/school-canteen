import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createStudent } from "../redux/slices/studentsSlice";
import { generateReferralCode } from "../utils/generateReferralCode";
import { useNavigate } from "react-router-dom";

const CreateStudentPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.students);

  const onSubmit = (data) => {
    const studentPayload = {
      ...data,
      referralCode: generateReferralCode(), //auto-generate
      totalSpent: 0, //default
    };

    dispatch(createStudent(studentPayload))
      .unwrap()
      .then(() => {
        alert("Student created successfully!");
        navigate("/students");
      })
      .catch((err) => {
        alert("Failed to create student: " + err.message);
      });
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Student</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Name:</label>
          <input
            type="text"
            {...register("name", { required: "Name is required" })}
            className="w-full border rounded p-2"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {loading ? "Creating..." : "Create Student"}
        </button>

        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
};

export default CreateStudentPage;
