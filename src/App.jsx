import { useState } from "react";

const App = () => {
  const [car, setCar] = useState({
    brand: "Mercedes",
    year: 2012,
    model: "C3",
    color: "Red",
  });

  const changeColor = () => {
    setCar((prev) => {
      return { ...prev, color: "blue" };
    });
  };

  return (
    <>
      <h1>
        My favourite {car.model} is from {car.brand} from the {car.year} and its
        color is {car.color}
      </h1>
      <button onClick={changeColor}>Blue</button>
    </>
  );
};

export default App;
