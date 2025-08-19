import React, { useEffect } from "react";
import ComponentB from "./ComponentB";
import { decrement, increment, setCube } from "../redux/counterSlice";
import { useDispatch, useSelector } from "react-redux";

function ComponentA() {
  const { count, cube } = useSelector((state) => state.counter);
  // console.log(counterState.count);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setCube(count * count * count));
  }, [count]);

  function increaseCounter() {
    dispatch(increment());
    console.log("Counter increased");
  }

  function decreaseCounter() {
    dispatch(decrement());
    console.log("Counter decreased");
  }

  return (
    <div style={{ border: "1px solid", padding: "1rem" }}>
      <h2>Component A</h2>
      <span style={{ display: "block", marginBottom: "1rem" }}>
        Value of A: {count}
      </span>
      <span style={{ display: "block", marginBottom: "1rem" }}>
        Value of C: {cube}
      </span>
      <div style={{ border: "1px solid black", padding: "1.6rem" }}>
        <button type="button" onClick={increaseCounter}>
          Increase Counter
        </button>{" "}
        &nbsp;
        <button type="button" onClick={decreaseCounter}>
          Decrease Counter
        </button>
      </div>
      <ComponentB />
    </div>
  );
}

export default ComponentA;
