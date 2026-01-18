import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";

// 1 fetchh all students
export const fetchStudents = createAsyncThunk(
    "students/fetchStudents",
    async () => {
        const response = await api.get("/students");
        return response.data;
    }
);

// 2 fetch student by id
export const fetchStudentById = createAsyncThunk(
    "students/fetchStudentById",
    async (studentId) => {
        const response = await api.get(
            `/students/${studentId}`
        );
        return response.data;
    }
);

// 3 create new student
export const createStudent = createAsyncThunk(
    "students/createStudent",
    async (studentData) => {
        const response = await api.post(
            "/students",
            studentData
        );
        return response.data;
    }
);

// 4 update student total spent
export const updateStudentSpent = createAsyncThunk(
    "students/updateStudentSpent",
    async ({ studentId, newTotal }) => {
        const res = await api.patch(
            `/students/${studentId}`,
            { totalSpent: newTotal }
        );
        return res.data;
    }
);

const studentsSlice = createSlice({
    name: "students",
    initialState: {
        students: [],
        selectedStudent: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearSelectedStudent(state) {
            state.selectedStudent = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // fetchStudents
            .addCase(fetchStudents.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudents.fulfilled, (state, action) => {
                state.loading = false;
                state.students = action.payload;
            })
            .addCase(fetchStudents.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // fetchStudentById
            .addCase(fetchStudentById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedStudent = action.payload;
            })
            .addCase(fetchStudentById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // createStudent
            .addCase(createStudent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createStudent.fulfilled, (state, action) => {
                state.loading = false;
                state.students.push(action.payload);
            })
            .addCase(createStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // update student total spent handler
            .addCase(updateStudentSpent.fulfilled, (state, action) => {
                const updatedStudent = action.payload;

                // update students list
                const index = state.students.findIndex(
                    (s) => s.id === updatedStudent.id
                );
                if (index !== -1) {
                    state.students[index] = updatedStudent;
                }

                // update detail page if open
                if (
                    state.selectedStudent &&
                    state.selectedStudent.id === updatedStudent.id
                ) {
                    state.selectedStudent = updatedStudent;
                }
            });
    },
});

export const { clearSelectedStudent } = studentsSlice.actions;
export default studentsSlice.reducer;
