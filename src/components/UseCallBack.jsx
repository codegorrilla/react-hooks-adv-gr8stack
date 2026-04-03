import { useState, useCallback } from "react";
import Header from "./Header";

const UseCallBack = () => {
  const [count, setCount] = useState(0);
  const changeCounter = () => {
    setCount((num) => num + 1);
  };

  const newFn = useCallback((count) => {}, [count]);
  return (
    <div className="container">
      <Header newFn={newFn} />
      <h1>{count}</h1>
      <button onClick={changeCounter}>Click here</button>
    </div>
  );
};

export default UseCallBack;
