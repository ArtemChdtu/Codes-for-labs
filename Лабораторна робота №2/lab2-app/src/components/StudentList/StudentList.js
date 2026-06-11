import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addStudent, removeStudent } from '../../store/studentSlice';
import { useForm } from 'react-hook-form';

function StudentList() {
  const students = useSelector((state) => state.studentsData.students);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(addStudent(data.fullName));
    reset();
  };

  return (
    <div style={{ marginTop: '10px', textAlign: 'left', background: '#f8f9fa', padding: '25px', borderRadius: '10px', color: '#212529', width: '100%', maxWidth: '480px', boxSizing: 'border-box', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
      <h2 style={{ borderBottom: '2px solid #0d6efd', paddingBottom: '10px', marginTop: 0, color: '#333', fontSize: '22px' }}>
        Реєстр студентів (Hook Form)
      </h2>
      
      <ul style={{ listStyleType: 'none', padding: 0, margin: '20px 0' }}>
        {students.map(student => (
          <li key={student.id} style={{ padding: '12px 0', borderBottom: '1px solid #dee2e6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '16px', fontWeight: '500', color: '#333' }}>{student.name}</span>
            <button onClick={() => dispatch(removeStudent(student.id))} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>Відрахувати</button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            {...register("fullName", { 
              required: "Це поле є обов'язковим!", 
              minLength: { value: 5, message: "Введіть мінімум 5 символів (Прізвище та Ім'я)" } 
            })}
            placeholder="ПІБ нового студента..." 
            style={{ 
              padding: '10px', 
              borderRadius: '5px', 
              border: errors.fullName ? '2px solid #dc3545' : '1px solid #ced4da',
              flexGrow: 1, 
              fontSize: '14px',
              outline: 'none'
            }} 
          />
          <button type="submit" style={{ background: '#198754', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', whiteSpace: 'nowrap' }}>
            Зарахувати
          </button>
        </div>
        
        {errors.fullName && (
          <span style={{ color: '#dc3545', fontSize: '12px', fontWeight: 'bold', marginTop: '2px' }}>
            {errors.fullName.message}
          </span>
        )}
      </form>
    </div>
  );
}

export default StudentList;