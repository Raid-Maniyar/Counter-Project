

import React, { useState, useEffect } from "react";
import "./Counter.css"

const Counter = () => {
  const [count, setCount] = useState(0);


  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);


  const handleIncrement = () => setCount(prev => prev + 1);
  const handleDecrement = () => setCount(prev => prev - 1);
  const handleReset = () => setCount(0);

  return (
     <div className="counter-container">
      <h1 className="title">React Counter</h1>
      <h2 className="count-display">{count}</h2>

      <div className="button-group">
        <button className="btn decrement" onClick={() => setCount(prev => prev - 1)}>-</button>
        <button className="btn increment" onClick={() => setCount(prev => prev + 1)}>+</button>
        <button className="btn reset" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
