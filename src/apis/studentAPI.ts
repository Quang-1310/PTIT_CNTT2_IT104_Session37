import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Student } from "../slices/studentSlice";


export const getAllStudent = createAsyncThunk(
    "students/getAllStudent",
    async () => {
        try {
            const res = await axios.get("http://localhost:8080/studens");
            console.log(res.data);          
            return res.data
        } catch (error) {
            console.log(error);        
        }
    }
)

export const addStudent = createAsyncThunk(
    "students/addStudent",
    async (newStudent: Student) => {
        try {
            const res = await axios.post("http://localhost:8080/studens", newStudent)
            return res.data
        } catch (error) {
            console.log(error);
        }
    }
)


export const deleteStudent = createAsyncThunk(
    "students/deleteStudent",
    async (id: string) => {
        try {
            await axios.delete(`http://localhost:8080/studens/${id}`)
            return id
        } catch (error) {
            console.log(error);
            
        }
    }
)

export const editStudent = createAsyncThunk(
    "students/editStudent",
    async(student: Student) => {
        try {
            const res = await axios.patch(`http://localhost:8080/studens/${student.id}`, student)
            return res.data            
        } catch (error) {
            console.log(error);
        }

    }

)