import { useLoaderData } from "react-router";
import Root from "../Root/Root";

const MyInstallation = () => {
  const allApps = useLoaderData();

  return (
    <div className="p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Your Installed Apps</h1>
        <p className="text-gray-600 mt-3">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
    </div>
  );
};

export default MyInstallation;
