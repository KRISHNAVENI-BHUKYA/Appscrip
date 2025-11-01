import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('<https://fakestoreapi.com/products>')
      .then(response => setProducts(response.data))
      .catch(error => console.error('API error:', error));
  }, []);

  return (
    <div>
      {/* Render products */}
    </div>
  );
};