import React from 'react';
import './App.css';
import Button from './components/Button/Button';
import StudentList from './components/StudentList/StudentList.js';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Інформаційна система кафедри ФІТІС</h1>
        
        <div className="button-group">
          <Button text="Список студентів" />
          <Button text="Навчальний план" />
        </div>

        <StudentList />
      </header>
    </div>
  );
}

export default App;