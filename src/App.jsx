import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import SnacksPage from "./pages/SnacksPage";
import StudentsPage from "./pages/StudentsPage";
import CreateStudentPage from "./pages/CeateStudentPage";
import StudentDetailPage from "./pages/StudentDetailPage";
import Navbar from "./components/NavBar";
import AdminSnacksPage from "./pages/AdminSnacksPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<SnacksPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/create-student" element={<CreateStudentPage />} />
        <Route path="/students/:id" element={<StudentDetailPage />} />
        <Route path="/add-snacks" element={<AdminSnacksPage />} />
      </Routes>
    </>
  );
}

export default App;
