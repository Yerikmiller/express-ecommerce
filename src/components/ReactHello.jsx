import { useState } from 'react';

export default function ReactHello() {
  const [count, setCount] = useState(0);

  return (
    <div className="react-component">
      <h2>React Component</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
