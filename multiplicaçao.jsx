import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './index.scss'

export default function MULT() {
  const [n1, setN1] = useState(0);
  const [n2, setN2] = useState(0);
  const [resultado, setResultado] = useState(null);

  function calcular() {
    setResultado(n1 * n2);
  }

  return (
    <div>
      <Link to={'/'}>vouTAR</Link>
      <br /><br />
      
      <input 
        type="number" 
        value={n1} 
        onChange={(e) => setN1(Number(e.target.value))} 
      />
      <input 
        type="number" 
        value={n2} 
        onChange={(e) => setN2(Number(e.target.value))} 
      />
      
      <button onClick={calcular}>
        Calcule
      </button>

      {resultado !== null && (
        <h2>Resultado: {resultado}</h2>
      )}
    </div>
  );
}
