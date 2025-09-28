import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import type { Student } from './types';

interface Props {
  open: boolean;
  initial?: Partial<Student>;
  onClose: () => void;
  onSubmit: (data: { id?: string; name: string; age: number; grade: string }) => void;
}

const StudentForm: React.FC<Props> = ({ open, initial = {}, onClose, onSubmit }) => {
  const [name, setName] = useState(initial.name ?? '');
  const [age, setAge] = useState(initial.age ?? 16);
  const [grade, setGrade] = useState(initial.grade ?? '');

  const [error, setError] = React.useState<Record<string, string>>({});


  useEffect(() => {
    setName(initial.name ?? '');
    setAge(initial.age ?? 16);
    setGrade(initial.grade ?? '');
  }, [initial, open]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if(!name.trim()){
      newErrors.name = "Name không được để trống"
    }
    if(age === 0){
      newErrors.age = "Tuổi không được bỏ trống"
    }
    if(!grade.trim()){
      newErrors.grade = "Grade không được bỏ trống"
    }
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if(Object.keys(newErrors).length > 0){
      setError(newErrors);
      return;
    }
    onSubmit({
      id: initial.id,
      name: name.trim(),
      age: Number(age),
      grade: grade.trim(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? 'Edit Student' : 'Add Student'}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            autoFocus
            error={!!error.name}
            helperText={error.name}

          />
          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            fullWidth
            error={!!error.age}
            helperText={error.age}

          />
          <TextField
            label="Grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            fullWidth
            placeholder="e.g. 10A1"
            error={!!error.grade}
            helperText={error.grade}

          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default StudentForm;
