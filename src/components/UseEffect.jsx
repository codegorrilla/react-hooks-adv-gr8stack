{
  /*
    Some examples of side effects that useEffect handles are:
    # Fetching data from API
    ## Directly updating the DOM
    ### Timers like setTimeOut and setInterval  
    
    usage flow:
    a. without any dependencies.
    b. with dependency. only executes once the component loads for the first time.
    c. with dependency name
    */
}

import { useEffect, useState } from "react";

export const UseEffect = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("codegorrilla");

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 2000);
  }, [count, name]);
  return (
    <>
      <h1>I've rendered {count} times!</h1>
    </>
  );
};
