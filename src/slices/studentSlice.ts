
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { addStudent, deleteStudent, editStudent, getAllStudent } from "../apis/studentAPI";

export type Student = {
    id: string;
    name: string;
    age: number;
    grade: string
}

type StudentType = {
    status: "idle" | "pending" | "fulfilled" | "rejected";
    data: Student[];
    error: undefined | string
}

const initialState: StudentType = {
    status: "idle",
    data: [],
    error: undefined
}

export const studentSlice = createSlice({
    name: "studentSlice",
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder
            .addCase(getAllStudent.pending, (state) => {state.status = "pending"})
            .addCase(getAllStudent.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.data = action.payload
            })

            .addCase(addStudent.pending, (state) => {state.status = "pending"})
            .addCase(addStudent.fulfilled, (state, action: PayloadAction<Student>) => {
                state.status = "fulfilled";
                state.data.push(action.payload);
            })

            .addCase(deleteStudent.pending, (state) => {state.status = "pending"})
            .addCase(deleteStudent.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.data = state.data.filter((student) => student.id !== action.payload)
            })

            .addCase(editStudent.fulfilled, (state, action) => {
                const updated = action.payload;
                const index = state.data.findIndex((s) => s.id === updated.id);
                if (index !== -1) {
                    state.data[index] = updated;
                }
            });
    },
})

export default studentSlice.reducer

