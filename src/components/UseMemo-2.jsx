import { useState, useMemo } from "react";

const UseMemo2 = () => {
  const [counter, setCounter] = useState(0);
  const [number, setNumber] = useState(0);

  const changeCounter = () => {
    setCounter(counter + 1);
  };

  const cubeNum = (num) => {
    return Math.pow(num, 3);
    console.log("Calculation Done.");
  };

  const result = useMemo(() => {
    return cubeNum(number);
  }, [number]);

  return (
    <>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      <h1>Cube of the number: {result}</h1>
      <button onClick={changeCounter}>Counter ++</button>
      <h1>Counter: {counter}</h1>
    </>
  );
};

export default UseMemo2;
