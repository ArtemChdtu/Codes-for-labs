import React, { createContext, useState } from 'react';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Іваненко Іван' },
    { id: 2, name: 'Петренко Петро' },
    { id: 3, name: 'Сидоренко Анна' }
  ]);

  const addStudent = (name) => {
    if (name.trim() === '') return;
    setStudents([...students, { id: Date.now(), name }]);
  };

  const removeStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, removeStudent }}>
      {children}
    </StudentContext.Provider>
  );
};