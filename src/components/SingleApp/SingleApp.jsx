import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoMdStarOutline } from "react-icons/io";
import { Link } from "react-router";
const SingleApp = ({ app }) => {
  return (
    <Link to={`/apps/${app.id}`}>
      <div className=" bg-white rounded-lg shadow-md overflow-hidden  hover:shadow-lg transition-transform duration-300 hover:scale-105 p-2">
        <img
          src={app.image}
          alt="App Thumbnail"
          className="w-full h-36 object-cover"
        />
        <div className="p-2">
          <h2 className="text-[13px] font-medium text-gray-800 truncate">
            <span>{app.title}</span>: <span>{app.description}</span>
          </h2>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-1 bg-green-100 text-green-600 text-[12px] font-semibold px-2 py-1 rounded-full">
              <MdOutlineFileDownload />
              <span>{app.downloads}</span>
            </div>
            <div className="flex items-center space-x-1 bg-orange-100 text-orange-500 text-[12px] font-semibold px-2 py-1 rounded-full">
              <IoMdStarOutline />
              <span>{app.ratingAvg}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SingleApp;
