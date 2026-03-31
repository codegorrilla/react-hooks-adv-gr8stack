{
  /*
    The React useMemo hook returns a memoized value (It's like caching a value so that it doesn't need to be recalculated.)
    The useMemo hook only runs when one of its dependencies gets updated.
    This can improve performance of the application. There is one more hook in React to improve performance, that is useCallBack hook.

    The useMemo and useCallback hooks are similar , the main difference is useMemo hook returns a memoized value and useCallBack hook returns a memoized function.
    */
}

import React, { useState, useMemo } from "react";

export const UseMemo = () => {
  const [number, setNumber] = useState(0);
  const [counter, setCounter] = useState(0);

  function cubeNum(num) {
    console.log("Calculation Done");
    return Math.pow(num, 3);
  }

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
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        Counter ++
      </button>
      <h1>Counter: {counter}</h1>
    </>
  );
};
