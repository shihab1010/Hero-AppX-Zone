import React from "react";
import { useNavigate } from "react-router";
import errorImg from "../../assets/error-404.png";

const NoPageFound = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="pt-5">
        <div className="flex items-center justify-center">
          <img src={errorImg} alt="" />
        </div>

        <h1 className="text-4xl font-bold text-center mt-3">
          Sorry, Page is Not Found 😿
        </h1>
        <div className="flex items-center justify-center py-5">
          <button
            type="button"
            className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  "
            onClick={() => navigate("/")}
          >
            Back To Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoPageFound;
