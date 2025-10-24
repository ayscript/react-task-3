import { useState } from "react";
import './counter.css'

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="counter">
      <div className="count-display">Count: {count}</div>
      <div className="btns">
        <button
          className="btn decrease"
          onClick={() => setCount((prev) => (prev <= 0 ? prev : prev - 1))}
        >
          Decrease
        </button>
        <button
          className="btn increase"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Increase
        </button>
        <button className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}
