import React, { Suspense, useEffect, useState } from "react";
import SingleApp from "../SingleApp/SingleApp";
import { Link, useNavigate, useNavigation } from "react-router";
import LoadingSpinner from "../../pages/LoadeingSpinner/LoadingSpinner";

const Apps = ({ slicedApps }) => {
  // console.log(slicedApps);
  const navigation = useNavigation();

  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    let timer;

    if (navigation.state === "loading") {
      setShowLoading(true);
    } else {
      timer = setTimeout(() => setShowLoading(false), 1000);
    }

    return () => clearTimeout(timer);
  }, [navigation.state]);

  const navigate = useNavigate();
  const handleClick = () => {
    setShowLoading(true);
    setTimeout(() => {
      navigate("/apps");
    }, 1000);
  };
  return (
    <div>
      <div className="app-card max-w-11/12 mx-auto  pt-10">
        <h1 className="text-3xl font-bold text-center">Trending Apps</h1>
        <p className="text-center text-gray-600 mt-3">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {showLoading ? (
            <div className="grid col-span-4">
              {" "}
              <LoadingSpinner />
            </div>
          ) : (
            slicedApps.map((app) => (
              <SingleApp key={app.id} app={app}></SingleApp>
            ))
          )}
          {/* {slicedApps.map((app) => (
            <SingleApp key={app.id} app={app}></SingleApp>
          ))} */}
        </div>
        <div className="flex items-center justify-center mt-5">
          <button
            onClick={handleClick}
            className="btn px-10 text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] mb-10"
          >
            Show All
          </button>
        </div>
      </div>
    </div>
  );
};

export default Apps;
