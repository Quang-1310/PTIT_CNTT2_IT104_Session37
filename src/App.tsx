import React, { useEffect, useMemo, useState } from 'react';

import { Button } from '@mui/material';
import type { Student } from './features/students/types';
import StudentForm from './features/students/StudentForm';
import StudentList from './features/students/StudentList';
import StudentSearchSortFilter from './features/students/StudentSearchSortFilter';
import { useAppDispatch, useAppSelector } from './hook/customeHook';
import type { RootState } from './store';
import {addStudent, deleteStudent, editStudent, getAllStudent } from './apis/studentAPI';

const App: React.FC = () => {
  const {data, status} = useAppSelector((state: RootState) => state.studentSlice);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getAllStudent());
  }, [dispatch])

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Partial<Student> | undefined>(undefined);
  const [isLoading] = useState<boolean>(false);


  // Search / filter / sort state
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'age'>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const grades = useMemo(() => {
    const g = Array.from(new Set(data.map((s) => s.grade))).sort(); 
    return g;
  }, [data]);

  const handleAddClick = () => {
    setEditing(undefined);
    setOpenForm(true);
  };

  const handleSubmit = (data: { id?: string; name: string; age: number; grade: string }) => {
    if (editing?.id) {
      const updatedStudent: Student = {
        id: editing.id,
        name: data.name,
        age: data.age,
        grade: data.grade,
      };
      dispatch(editStudent(updatedStudent));
    } else {
      const newStudent: Student = {
        id: Date.now().toString(),
        name: data.name,
        age: data.age,
        grade: data.grade,
      };
      dispatch(addStudent(newStudent));
    }
    setOpenForm(false);
  };

  const handleDelete = (id: string) => {
    const confirm = window.confirm("Xác nhận xoá học sinh");
    if(confirm){
      dispatch(deleteStudent(id));
    }
  }

  const handleEditClick = (student: Student) => {
    setEditing(student);
    setOpenForm(true)
  }


  const handleClearFilters = () => {
    setSearch('');
    setGradeFilter('all');
    setSortBy('name');
    setSortDir('asc');
  };

  // Selector logic: apply search, filter, sort
  const filteredSorted = useMemo(() => {
    let out = data.slice();

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      out = out.filter((s) => s.name.toLowerCase().includes(q));
    }

    if (gradeFilter !== 'all') {
      out = out.filter((s) => s.grade === gradeFilter);
    }

    out.sort((a, b) => {
      if (sortBy === 'name') {
        const r = a.name.localeCompare(b.name);
        return sortDir === 'asc' ? r : -r;
      } else {
        const r = a.age - b.age;
        return sortDir === 'asc' ? r : -r;
      }
    });

    return out;
  }, [data, search, gradeFilter, sortBy, sortDir]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">🎓 Student Manager</h1>

      <div className="flex gap-4 mb-4">
        <Button variant="contained" color="primary" onClick={handleAddClick}>
          Add Student
        </Button>
      </div>

      <StudentSearchSortFilter
        search={search}
        gradeFilter={gradeFilter}
        sortBy={sortBy}
        sortDir={sortDir}
        grades={grades}
        onSearchChange={setSearch}
        onGradeChange={setGradeFilter}
        onSortChange={(by, dir) => {
          setSortBy(by);
          setSortDir(dir);
        }}
        onClear={handleClearFilters}
      />

      {(status === "pending" || isLoading) && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(156, 163, 175, 0.7)", 
            zIndex: 50,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                border: "2px solid #3B82F6", 
                borderTopColor: "transparent", 
                borderRadius: "50%",
                width: "32px", 
                height: "32px", 
                animation: "spin 1s linear infinite",
              }}
            ></div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <StudentList
          students={filteredSorted}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      </div>

      <StudentForm
        open={openForm}
        initial={editing}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default App;
