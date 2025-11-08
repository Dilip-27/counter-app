import React, { useState } from 'react';

const FunctionalCounter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(c => c + 1);
  const decrement = () => { if (count > 0) setCount(c => c - 1); };

  return (
    <div className="counter-card">
      <h2 className="counter-title">Functional Component</h2>
      <div className="counter-display">{count}</div>
      <div className="counter-buttons">
        <button className="btn btn-decrement" onClick={decrement} disabled={count === 0}>-</button>
        <button className="btn btn-increment" onClick={increment}>+</button>
      </div>
    </div>
  );
};

export default FunctionalCounter;
