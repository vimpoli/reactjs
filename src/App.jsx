import React, { useState, useEffect, useRef, Component } from "react";
import Card from "./Card";
import ComponentA from "./components/ComponentA";
import ProductsTable from "./components/ProductsTable";
import Header from "./components/Header";
function App() {
  const [count, setCount] = useState(0);

  const titleRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(
    () => {
      console.log(count);
      console.log(titleRef);

      test();
      // if(count > 50) return;
      // setCount(count +1); This will cause an infinite loop

      return () => {
        // Cleanup
      };
    },
    [count] //dependencies (state variable)
  );

  function test() {
    console.log("test");
  }
  return (
    <div>
      <ProductsTable />
      <span>Count: {count}</span>
      <ComponentA />
      <hr />
      <button onClick={() => setCount(count + 5)}>Click Me!</button>
      <button onClick={() => inputRef.current.focus()}>Focus</button>

      <h1 ref={titleRef}>Hello World</h1>
      <input type="text" ref={inputRef} />
      <Card name="Samsung Ultra S24" brand="Samsung" price={200000} />
      <Card name="Iphone 14" brand="Apple" price={190000} />
      <Card name="OnePlus Nord 3" brand="OnePlus" price={50000} />
      <Card name="Realme 8i" brand="MI" />
    </div>
  );
}

export default App;
