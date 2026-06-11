import React from 'react';

function Button({ text, onClick, isActive }) {
  return (
    <button 
      onClick={onClick}
      style={{ 
        margin: '10px', padding: '10px 20px', cursor: 'pointer',
        backgroundColor: isActive ? '#0d6efd' : '#e9ecef', 
        color: isActive ? 'white' : 'black', border: 'none', borderRadius: '5px', fontWeight: 'bold'
      }}>
      {text}
    </button>
  );
}

export default Button;