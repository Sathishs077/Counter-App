
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="card">
      <h2>Counter</h2>

      <h1>{count}</h1>

      <div className="buttons">
        <button onClick={increment}>Increment</button>

        <button onClick={decrement}>Decrement</button>

        <button onClick={reset}>Reset</button>
      </div>

      {count === 0 && (
        <p className="message">
          Minimum limit reached
        </p>
      )}
    </div>
  );
}

export default Counter;
