import { useState } from "react";

import "./App.css";
import { Greeting } from "./components/Greeting/Greeting";
import { Message } from "./components/Message/Message";
import { Button } from "./components/Button/Button";

function App() {
  const btnCLick = () => {
    console.log("btn clicked");
  };
  return (
    <>
      <Greeting name="Іван" />
      <Message text="10?" />
      {/* <Button onClick={() => alert("btn clicked")} /> */}
      <Button onClick={btnCLick} />
    </>
  );
}

export default App;
