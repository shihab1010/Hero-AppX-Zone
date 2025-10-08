import React from "react";
import SingleApp from "../SingleApp/SingleApp";
import { Link } from "react-router";

const Apps = ({ slicedApps }) => {
  return (
    <div>
      <div className="app-card max-w-11/12 mx-auto  pt-10">
        <h1 className="text-3xl font-bold text-center">Trending Apps</h1>
        <p className="text-center text-gray-600 mt-3">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {slicedApps.map((app) => (
            <SingleApp key={app.id} app={app}></SingleApp>
          ))}
        </div>
        <div className="flex items-center justify-center mt-5">
          <Link to="/apps">
            <button className="btn px-10 text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] mb-10">
              Show All
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Apps;
