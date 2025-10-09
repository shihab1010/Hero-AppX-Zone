import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../../components/Footer/Footer";
import LoadingSpinner from "../LoadeingSpinner/LoadingSpinner";

const Root = () => {
  // const navigation = useNavigation();

  // const [showLoading, setShowLoading] = useState(false);

  // useEffect(() => {
  //   let timer;

  //   if (navigation.state === "loading") {
  //     setShowLoading(true);
  //   } else {
  //     timer = setTimeout(() => setShowLoading(false), 2000);
  //   }

  //   return () => clearTimeout(timer);
  // }, [navigation.state]);
  return (
    <div className="">
      <Navbar></Navbar>
      {/* {showLoading && <LoadingSpinner />} */}
      <div className="bg-[#D2D2D2]">
        <Outlet></Outlet>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Root;
