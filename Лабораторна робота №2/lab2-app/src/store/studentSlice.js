import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  students: [
    { id: 1, name: 'Іваненко Іван' },
    { id: 2, name: 'Пeтренко Петро' },
    { id: 3, name: 'Сидоренко Анна' }
  ]
};

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.students.push({ id: Date.now(), name: action.payload });
    },
    removeStudent: (state, action) => {
      state.students = state.students.filter(student => student.id !== action.payload);
    }
  }
});

export const { addStudent, removeStudent } = studentSlice.actions;

export default studentSlice.reducer;