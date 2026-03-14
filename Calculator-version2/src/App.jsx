/** @format */

import Input from "./components/input";
import Buttons from "./components/buttons";
import "./App.css";
import { useState } from "react";

function App() {
  const [calVal, setCalVal] = useState("");
  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      const result = eval(calVal);
      setCalVal(result);
    } else {
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <div className="calculator">
      <Input inpVal={calVal}> </Input>
      <Buttons onButtonClick={onButtonClick} />
    </div>
  );
}

export default App;
