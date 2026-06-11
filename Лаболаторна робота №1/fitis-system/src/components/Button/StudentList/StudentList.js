import React, { useState } from 'react';
import './StudentList.css';

function StudentList() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Ломака Артем', group: 'WEB-2311' },
    { id: 2, name: 'Шевченко Тарас', group: 'WEB-2312' }
  ]);

  const handleAddStudent = () => {
    const newStudent = {
      id: Date.now(),
      name: 'Новий Студент',
      group: 'WEB-2311'
    };

    setStudents([...students, newStudent]);
  };

  return (
    <div className="student-list-container">
      <h2>Реєстр студентів</h2>
      
      <ul className="student-list">
        {students.map((student) => (
          <li key={student.id} className="student-item">
            <span className="student-name">{student.name}</span>
            <span className="student-group">{student.group}</span>
          </li>
        ))}
      </ul>

      <button className="action-button" onClick={handleAddStudent}>
        Зарахувати студента
      </button>
    </div>
  );
}

export default StudentList;