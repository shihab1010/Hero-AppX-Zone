import React from "react";
import { useLoaderData } from "react-router";
import SingleApp from "../../components/SingleApp/SingleApp";

const AllApp = () => {
  const allApp = useLoaderData();
  return (
    <div className="max-w-11/12 mx-auto py-10">
      <h1 className="text-3xl font-bold text-center">Our All Applications</h1>
      <p className="text-center text-gray-600 mt-3">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="flex items-center justify-between">
        <p className="font-bold">
          (<span>{allApp.length}</span>) Apps Found
        </p>
        <h1>search bar</h1>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {allApp.map((app) => (
          <SingleApp key={app.id} app={app}></SingleApp>
        ))}
      </div>
    </div>
  );
};

export default AllApp;
