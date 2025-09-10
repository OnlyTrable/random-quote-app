import React from 'react';
import QuoteDisplay from './components/oneQuote';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Генератор випадкових цитат</h1>
      <QuoteDisplay />
    </div>
  );
}

export default App;