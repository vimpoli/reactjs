import React from "react";
import { useState } from "react";
import Card from "./Card";

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <span>Count: {count}</span>
      <button onClick={() => setCount(count + 1)}>Click Me!</button>
      <Card name="Samsung Ultra S24" brand="Samsung" price={200000} />
      <Card name="Iphone 14" brand="Apple" price={190000} />
      <Card name="OnePlus Nord 3" brand="OnePlus" price={50000} />
      <Card name="Realme 8i" brand="Realme" />
    </div>
  );
}

export default App;
