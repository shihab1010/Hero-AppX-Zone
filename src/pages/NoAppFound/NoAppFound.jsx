import React from "react";
import notFound from "../../assets/App-Error.png";

const NoAppFound = () => {
  return (
    <div>
      <img src={notFound} alt="" />
      <h1 className="text-4xl font-bold text-center mt-3">
        Sorry, App is Not Found.
      </h1>
    </div>
  );
};

export default NoAppFound;
