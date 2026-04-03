import { useState } from "react";
import { UseEffect } from "./components/UseEffect";
import UseCallBack from "./components/UseCallBack";

const App = () => {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount((count) => {
      return count + 4;
    });
  };

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={increaseCount}>Increment by 4</button>
      {/* <UseEffect /> */}
      <UseCallBack />
    </>
  );
};

export default App;
