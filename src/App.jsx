import React from "react";
import { Route, Routes } from "react-router-dom";
import Countries from "./page/Countries";

const App = () => {
  return (
    <Routes>
      <Route path="/countries" element={<Countries />} />
    </Routes>
  );
};

export default App;