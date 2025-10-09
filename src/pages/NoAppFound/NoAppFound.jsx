import React from "react";
import notFound from "../../assets/App-Error.png";
import { useNavigate } from "react-router";

const NoAppFound = () => {
  const navigate = useNavigate();
  return (
    <div className="pt-5">
      <div className="flex items-center justify-center">
        <img src={notFound} alt="" />
      </div>

      <h1 className="text-4xl font-bold text-center mt-3">
        Sorry, App is Not Found.
      </h1>
      <div className="flex items-center justify-center py-5">
        <button
          type="button"
          className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  "
          onClick={() => navigate(-1)}
        >
          Back To Apps
        </button>
      </div>
    </div>
  );
};

export default NoAppFound;
