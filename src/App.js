
import React from "react";
import Counter from "./components/Counter";
import RandomNumber from "./components/RandomNumber";
import "./App.css";

function App() {
  return (
    <div className="container">

      <h1>Simple Game</h1>

      <div className="sections">

        <Counter />

        <RandomNumber />

      </div>

    </div>
  );
}

export default App;
