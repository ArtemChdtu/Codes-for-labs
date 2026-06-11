import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import './App.css';
import StudentList from './components/StudentList/StudentList';
import Plan from './components/Plan/Plan';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App" style={{ backgroundColor: '#282c34', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px', boxSizing: 'border-box', color: 'white' }}>
          
          <span style={{ background: '#0dcaf0', color: 'black', padding: '5px 15px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>Спеціальність 126</span>
          <h1 style={{ marginTop: '20px', textAlign: 'center' }}>Інформаційна система кафедри ФІТІС</h1>
          <p style={{ opacity: 0.8, textAlign: 'center', marginTop: 0 }}>База даних обліку студентів, успішності та навчальних дисциплін</p>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', margin: '20px 0' }}>
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
              Список студентів
            </NavLink>
            <NavLink to="/plan" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
              Навчальний план
            </NavLink>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <Routes>
              <Route path="/" element={<StudentList />} />
              <Route path="/plan" element={<Plan />} />
            </Routes>
          </div>

        </div>
      </Router>
    </Provider>
  );
}

export default App;