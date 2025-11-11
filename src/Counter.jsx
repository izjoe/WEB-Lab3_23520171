import { useState } from 'react';

function Counter() {
  // useState hook - manages component memory/state
  const [count, setCount] = useState(0);

  // Event handler to increment count
  const handleIncrement = () => {
    setCount(count + 1);
  };

  // Optional: Add decrement and reset functionality
  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h2>Counter Component</h2>
      <p className="count-display">Current Count: <strong>{count}</strong></p>
      
      <div className="button-group">
        <button onClick={handleDecrement} className="btn btn-decrement">
          Decrement
        </button>
        <button onClick={handleIncrement} className="btn btn-increment">
          Increment
        </button>
        <button onClick={handleReset} className="btn btn-reset">
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;