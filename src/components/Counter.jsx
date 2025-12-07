// src/components/Counter.jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [isIncrement, setIsIncrement] = useState(true);

  const handleClick = () => {
    setCount(prev => isIncrement ? prev + 1 : prev - 1);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Count: {count}</h2>

      <label>
        <input
          type="radio"
          checked={isIncrement}
          onChange={() => setIsIncrement(true)}
        />
        Increment
      </label>

      <label style={{ marginLeft: "10px" }}>
        <input
          type="radio"
          checked={!isIncrement}
          onChange={() => setIsIncrement(false)}
        />
        Decrement
      </label>

      <br /><br />
      <button onClick={handleClick}>Change</button>
    </div>
  );
}
