import React from 'react';
import ReactDOM from 'react-dom/client';
import TaxCalculator from './components/TaxCalculator';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TaxCalculator />
  </React.StrictMode>
);
