import React, { useState } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoIosStar } from "react-icons/io";
import { FcLike } from "react-icons/fc";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import swal from "sweetalert";
import { addToLocalStorage } from "../../components/Utility/utility";

const AppDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const intId = parseInt(id);

  const allApp = useLoaderData();

  if (!allApp) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  const app = Array.isArray(allApp)
    ? allApp.find((a) => a.id === intId)
    : allApp;

  if (!app) {
    <p>App not found</p>;
    return;
  }

  const RatingData = app.ratings || [];
  const [isInstalled, setIsInstalled] = useState(false);
  const handleInstall = (app) => {
    setIsInstalled(true);
    swal("Installed Successfully!", "", "success");
    addToLocalStorage(app.id);
  };

  return (
    <div className="p-4">
      <div className="">
        <div className="text-right">
          <button
            onClick={() => navigate(-1)}
            className="bg-black text-white p-3 rounded-lg"
          >
            Go Back
          </button>
        </div>
        <div className="flex flex-col md:flex-row rounded-md p-4 w-full max-w-2xl">
          <div className="flex-shrink-0 w-48 h-48 flex items-center justify-center bg-white rounded-md overflow-hidden">
            <img
              src={app.image}
              alt="App Logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="ml-4 flex flex-col justify-between w-full">
            <div>
              <h2 className="text-[16px] font-semibold text-gray-900">
                {app.title}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Developed by{" "}
                <a href="#" className="text-purple-600 hover:underline">
                  {app.companyName}
                </a>
              </p>

              <div className="flex items-center gap-10 mt-3">
                <div>
                  <span className="text-green-700 text-2xl">
                    <MdOutlineFileDownload />
                  </span>
                  <p className="text-xs text-gray-500">Downloads</p>
                  <p className="font-bold text-gray-800 text-[15px]">
                    {app.downloads}
                  </p>
                </div>

                <div>
                  <span className="text-orange-400 text-2xl">
                    <IoIosStar />
                  </span>
                  <p className="text-xs text-gray-500">Average Ratings</p>
                  <p className="font-bold text-gray-800 text-[15px]">
                    {app.ratingAvg}
                  </p>
                </div>

                <div>
                  <span className="text-2xl">
                    <FcLike />
                  </span>
                  <p className="text-xs text-gray-500">Total Reviews</p>
                  <p className="font-bold text-gray-800 text-[15px]">
                    {app.reviews}
                  </p>
                </div>
              </div>
            </div>

            <button
              disabled={isInstalled}
              onClick={() => handleInstall(app)}
              className="mt-4 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2 px-5 rounded-md w-fit"
            >
              {isInstalled ? "Installed" : `Install Now (${app.size} MB)`}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h1 className="text-2xl font-bold mb-4">Ratings</h1>
        {RatingData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={RatingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#FF8811" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No rating data available</p>
        )}
      </div>
      <div>
        <h1 className="text-2xl font-bold mb-4">Description</h1>
        <p>{app.description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
