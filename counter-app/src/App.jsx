import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "./index.css";
import Counter from "./Counter";

function App() {
  return (
    <div className="container">
      <h1>Counter App</h1>

      <div className="counters">
        <Counter title="Counter 1" step={1} />
      </div>
    </div>
  );
}

export default App;

