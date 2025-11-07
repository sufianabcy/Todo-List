import { useState } from "react";
import Todo from "./Components/Todo";
import Header from "./Components/Header";
import "./App.css";
function App() {
  return (
    <div className="App">
      {/* <InlineComponents/>
        <OutlineComponent/> */}
      <Header />
      <Todo />
    </div>
  );
}

export default App;
