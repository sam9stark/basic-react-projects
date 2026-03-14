/** @format */

import Clock from "./components/ClockHeader";
import Description from "./components/description";
import Time from "./components/Time";
import "./App.css";

function App() {
  return (
    <div className="hero">
      <Clock />
      <Description />
      <Time />
    </div>
  );
}

export default App;
