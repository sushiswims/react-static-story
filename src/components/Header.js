import React from 'react';

function Header() {
  return (
    <header style={headerStyle}>
      <h1>The Tortoise and the Hare</h1>
      <p style={subtitleStyle}>A Classic Aesop's Fable</p>
    </header>
  );
}

const headerStyle = {
  backgroundColor: '#4CAF50',
  color: 'white',
  padding: '20px',
  textAlign: 'center',
  borderRadius: '8px 8px 0 0'
};

const subtitleStyle = {
  fontSize: '16px',
  fontStyle: 'italic',
  margin: '10px 0 0 0'
};

export default Header;