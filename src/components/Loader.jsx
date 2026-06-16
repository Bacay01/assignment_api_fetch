import React from "react";
import "./loader.css";

const Loader = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center "
      style={{ height: "100vh" }}
    >
      <div className="loader" style={{ height: "fit-content" }}></div>
    </div>
  );
};

export default Loader;