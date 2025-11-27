import { useState } from "react";

export default function Counter({ title, step }) {
  const [count, setCount] = useState(0);

  // Prevent count from going below 0
  function decrease() {
    setCount((prev) => Math.max(0, prev - step));
  }

  function increase() {
    setCount((prev) => prev + step);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="card">
      <h2>{title}</h2>

      <h1 className="count">{count}</h1>

      <div className="buttons">
        <button onClick={increase}>+</button>
        <button onClick={decrease}>-</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
