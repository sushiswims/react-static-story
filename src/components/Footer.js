import React from 'react';

function Footer() {
  return (
    <footer style={footerStyle}>
      <h3>Moral of the Story</h3>
      <p style={moralStyle}>
        "Slow and steady wins the race."
      </p>
      <p>
        This timeless fable teaches us that persistence and determination are more 
        important than natural talent or speed. Overconfidence can lead to failure, 
        while consistent effort leads to success.
      </p>
    </footer>
  );
}

const footerStyle = {
  backgroundColor: '#333',
  color: 'white',
  padding: '20px',
  textAlign: 'center',
  borderRadius: '0 0 8px 8px'
};

const moralStyle = {
  fontSize: '20px',
  fontWeight: 'bold',
  fontStyle: 'italic',
  color: '#4CAF50',
  margin: '15px 0'
};

export default Footer;