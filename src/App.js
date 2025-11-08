import React from 'react';
import ClassCounter from './components/ClassCounter';
import FunctionalCounter from './components/FunctionalCounter';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <h1 className="main-heading">Assignment-2 Counter Application</h1>
      <div className="counters-container">
        <ClassCounter />
        <FunctionalCounter />
      </div>
    </div>
  );
}

export default App;
