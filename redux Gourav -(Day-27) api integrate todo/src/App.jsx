import React from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import CardContainer from "./components/CardContainer";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="p-5">
        <Form />
        <CardContainer />
      </div>
    </>
  );
};

export default App;
// 123;
