import React from "react";
import Banner from "../../components/Banner/Banner";

import { useLoaderData } from "react-router";
import Apps from "../../components/Apps/Apps";

const Home = () => {
  const allApps = useLoaderData();
  const slicedApps = allApps.slice(0, 8);

  return (
    <div>
      <Banner></Banner>
      <Apps slicedApps={slicedApps}></Apps>
    </div>
  );
};

export default Home;
